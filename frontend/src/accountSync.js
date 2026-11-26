
import { API_BASE_URL } from "./api";

const PROFILE_KEY = "mindnutri_user_profile";
const TOKEN_KEY = "mindnutri_auth_token";

let syncQueue = Promise.resolve();

function getLocalWellnessData() {
  const data = {};

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);

    if (
      key &&
      key.startsWith("mindnutri_") &&
      key !== PROFILE_KEY &&
      key !== TOKEN_KEY
    ) {
      const rawValue = localStorage.getItem(key);

      if (rawValue !== null) {
        try {
          data[key] = JSON.parse(rawValue);
        } catch {
          data[key] = rawValue;
        }
      }
    }
  }

  return data;
}

async function sendAccountData(token, data) {
  const response = await fetch(`${API_BASE_URL}/account/data`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ data }),
  });

  const result = await response.json();

  if (!response.ok || result.status !== "success") {
    throw new Error(result.message || "Could not save account data.");
  }
}

function mergeRecords(localValue, serverValue) {
  if (!Array.isArray(localValue) || !Array.isArray(serverValue)) {
    return serverValue;
  }

  const merged = new Map();

  [...serverValue, ...localValue].forEach((item) => {
    const key =
      item && typeof item === "object" && item.id != null
        ? `id:${item.id}`
        : `value:${JSON.stringify(item)}`;

    const existing = merged.get(key);

    if (!existing) {
      merged.set(key, item);
      return;
    }

    const existingTime = Date.parse(
      existing.timestamp || existing.updated_at || ""
    );

    const newTime = Date.parse(
      item.timestamp || item.updated_at || ""
    );

    if (
      Number.isFinite(newTime) &&
      (!Number.isFinite(existingTime) || newTime >= existingTime)
    ) {
      merged.set(key, item);
    }
  });

  return Array.from(merged.values());
}

export async function syncAccountData(token) {
  if (!token) {
    throw new Error("Missing authentication token.");
  }

  const response = await fetch(`${API_BASE_URL}/account/data`, {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json();

  if (!response.ok || result.status !== "success") {
    throw new Error(result.message || "Could not load account data.");
  }

  const localData = getLocalWellnessData();

  const serverData =
    result.data && typeof result.data === "object"
      ? result.data
      : {};

  const uploadData = {};
  const restoreData = {};
  const mergedData = {};

  for (const [key, localValue] of Object.entries(localData)) {
    if (!(key in serverData)) {
      uploadData[key] = localValue;
      continue;
    }

    const serverValue = serverData[key];

    if (
      Array.isArray(localValue) &&
      Array.isArray(serverValue)
    ) {
      const merged = mergeRecords(localValue, serverValue);

      mergedData[key] = merged;

      if (JSON.stringify(merged) !== JSON.stringify(serverValue)) {
        uploadData[key] = merged;
      }
    }
  }

  for (const [key, value] of Object.entries(serverData)) {
    if (!(key in localData)) {
      restoreData[key] = value;
    }
  }

  if (Object.keys(uploadData).length > 0) {
    await sendAccountData(token, uploadData);
  }

  window.__mindnutriSyncPaused = true;

  try {
    for (const [key, value] of Object.entries(mergedData)) {
      localStorage.setItem(key, JSON.stringify(value));
    }

    for (const [key, value] of Object.entries(restoreData)) {
      localStorage.setItem(key, JSON.stringify(value));
    }
  } finally {
    window.__mindnutriSyncPaused = false;
  }

  return {
    uploaded: Object.keys(uploadData).length,
    restored: Object.keys(restoreData).length,
    merged: Object.keys(mergedData).length,
  };
}

export function startAccountAutoSync() {
  if (window.__mindnutriAccountSyncInstalled) {
    return;
  }

  window.__mindnutriAccountSyncInstalled = true;

  const originalSetItem = Storage.prototype.setItem;

  Storage.prototype.setItem = function (key, value) {
    originalSetItem.call(this, key, value);

    if (
      this !== window.localStorage ||
      typeof key !== "string" ||
      !key.startsWith("mindnutri_") ||
      key === PROFILE_KEY ||
      key === TOKEN_KEY ||
      window.__mindnutriSyncPaused
    ) {
      return;
    }

    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) return;

    let parsedValue = value;

    try {
      parsedValue = JSON.parse(value);
    } catch {
      // Preserve non-JSON string values.
    }

    syncQueue = syncQueue
      .then(() => sendAccountData(token, { [key]: parsedValue }))
      .catch((error) => {
        console.error("MINDNUTRI background sync failed:", error);
      });
  };
}
