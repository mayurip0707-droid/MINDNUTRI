\# MINDNUTRI — Your Mental \& Nutritional Wellness Companion



\*\*Understand yourself. Live better.\*\*



MINDNUTRI is a web-based mental and nutritional wellness companion designed to help users track their lifestyle, understand their emotional well-being, monitor daily habits, and gain meaningful wellness insights.



It combines local Machine Learning and Natural Language Processing (NLP) with lifestyle tracking features to provide a unified wellness experience.



\*\*Local Engine \& Zero External AI APIs\*\*



\---



\## 🌿 Key Features



\### 1. Dashboard

\- Personalized wellness dashboard.

\- Overview of lifestyle and wellness activities.

\- Quick access to different wellness modules.



\### 2. Mood Journal

\- Record daily moods and personal reflections.

\- Local NLP-based sentiment classification.

\- Emotion detection using trained Machine Learning models.

\- Emotion categories include happiness, sadness, stress, anger, calm, and fear.



\### 3. Stress Assessment

\- Machine Learning-based stress prediction.

\- Stress score and category assessment.

\- View stress assessment history.



\### 4. Nutrition Logger

\- Track daily food intake and nutrition.

\- Monitor calories, protein, carbohydrates, and fats.

\- Meal-wise food logging.

\- Daily hydration tracking.



\### 5. Sleep Tracker

\- Record sleep and wake-up times.

\- Monitor sleep duration.

\- Track sleep patterns and history.



\### 6. Goals \& Action Plan

\- Set personal wellness goals.

\- Track progress towards lifestyle targets.

\- Follow practical wellness action plans.



\### 7. Weekly Wellness Report

\- Review weekly wellness activity.

\- View summarized lifestyle progress.

\- Print wellness reports.



\### 8. Wellness Insights

\- View insights based on recorded wellness activities.

\- Understand lifestyle patterns and progress.



\### 9. Wellness Analytics

\- Visualize wellness trends through interactive charts.

\- Explore mood, stress, sleep, nutrition, and hydration data.

\- View different analysis periods.



\### 10. Menstrual Wellness

\- Track menstrual cycle information.

\- Record symptoms and period history.

\- View estimated cycle phases and predictions.



\### 11. My Profile

\- Manage personal profile information.

\- Maintain account-related information.



\---



\## 📸 Screenshots



\### Home Page

!\[Home Page](docs/screenshots/home.png)



\### Dashboard

!\[Dashboard Top](docs/screenshots/dashboard-top.png)



!\[Dashboard Bottom](docs/screenshots/dashboard-bottom.png)



\### Mood Journal

!\[Mood Journal](docs/screenshots/mood-journal.png)



\### Stress Assessment

!\[Stress Assessment](docs/screenshots/stress-assessment.png)



\### Nutrition Logger

!\[Nutrition Logger](docs/screenshots/nutrition.png)



\### Sleep Tracker

!\[Sleep Tracker](docs/screenshots/sleep-tracker.png)



\### Wellness Analytics

!\[Wellness Analytics](docs/screenshots/wellness-analytics.png)



\### Weekly Wellness Report

!\[Weekly Wellness Report](docs/screenshots/weekly-report.png)



\---



\## 🧠 Machine Learning \& NLP



MINDNUTRI uses locally trained Machine Learning models and NLP techniques.



\*\*Technologies and techniques:\*\*

\- TF-IDF Vectorization

\- N-gram text features

\- Logistic Regression

\- Sentiment Classification

\- Emotion Detection

\- Stress Prediction

\- Joblib model serialization



The trained models are stored locally in the project repository and used by the Flask backend.



\*\*No external AI APIs are used.\*\* The application does not depend on OpenAI, Gemini, ChatGPT, Claude, or Hugging Face APIs.



\---



\## 🛠️ Technology Stack



| Layer | Technologies |

|---|---|

| Frontend | React 19, JavaScript, CSS |

| Build Tool | Vite |

| Routing | React Router |

| Charts | Recharts |

| Backend | Python, Flask |

| API | Flask-CORS |

| Machine Learning | Scikit-learn |

| NLP | NLTK, TF-IDF |

| Data Processing | Pandas, NumPy, SciPy |

| Model Storage | Joblib |

| Database | PostgreSQL |

| Database Hosting | Neon |

| Deployment | Render |

| Version Control | Git \& GitHub |



\---



\## 🏗️ Project Architecture



```text

MINDNUTRI/

│

├── backend/

│   ├── app.py

│   ├── requirements.txt

│   └── nutrition/

│       └── nutrition\_engine.py

│

├── frontend/

│   ├── src/

│   │   ├── pages/

│   │   ├── MoodJournal.jsx

│   │   ├── App.jsx

│   │   └── api.js

│   └── package.json

│

├── ml/

│   ├── mood/

│   │   └── mood\_engine.py

│   ├── models/

│   └── data/

│

├── docs/

│   └── screenshots/

│

└── README.md

```



\---



\## ⚙️ Installation \& Setup



\### Prerequisites



Install the following before running the project:



\- Python

\- Node.js and npm

\- PostgreSQL database (Neon can be used)



\### 1. Clone the Repository



```bash

git clone https://github.com/mayurip0707-droid/MINDNUTRI.git

cd MINDNUTRI

```



\### 2. Backend Setup



Open a terminal in the project root:



```bash

cd backend

python -m venv venv

```



Activate the virtual environment.



\*\*Windows:\*\*



```cmd

venv\\Scripts\\activate

```



Install dependencies:



```bash

pip install -r requirements.txt

```



Configure the PostgreSQL connection using the `DATABASE\_URL` environment variable. Use your own PostgreSQL connection string and keep database credentials private.



Start the Flask backend:



```bash

python app.py

```



The backend uses:



```text

http://127.0.0.1:5000

```



\### 3. Frontend Setup



Open another terminal in the project root:



```bash

cd frontend

npm install

```



Configure the frontend environment variable:



```text

VITE\_API\_BASE\_URL=http://127.0.0.1:5000

```



Start the development server:



```bash

npm run dev

```



Open the local URL displayed by Vite in your browser.



\---



\## 🌐 Live Demo



\*\*Frontend:\*\*  

https://mindnutri-frontend.onrender.com/



\*\*Backend:\*\*  

https://mindnutri-backend.onrender.com



\---



\## 🔐 Data \& Privacy



\- PostgreSQL is used for account-related data storage.

\- Backend database connectivity is configured through environment variables.

\- Sensitive credentials and database connection strings should never be committed to GitHub.

\- Local Machine Learning models are used for prediction and text analysis.



\---



\## 🎯 Project Objective



The objective of MINDNUTRI is to bring mental wellness tracking and nutritional lifestyle monitoring together in one platform.



It aims to encourage self-awareness, healthy habits, and informed lifestyle decisions through data-driven insights.



\---



\## ⚠️ Disclaimer



MINDNUTRI is a wellness companion developed for educational purposes and lifestyle tracking only.



It is \*\*not a medical diagnosis system\*\* and does not replace professional medical, psychological, or nutritional advice.



\---



\## 👩‍💻 Developed As



\*\*Final Year B.Sc. Data Science Project\*\*



MINDNUTRI — Your Mental \& Nutritional Wellness Companion



\*\*Built with React, Flask, Machine Learning, NLP, and PostgreSQL.\*\*

