🔐 Secure Login System with AI-Based Fraud Detection

A full-stack cybersecurity-focused authentication system that combines secure login mechanisms with AI-driven risk analysis to detect suspicious login behavior in real time.

This project is designed to simulate real-world security systems used in modern applications and is built to be resume and placement ready.

🚀 Features
🔑 Authentication & Security

User registration with strong password validation

Password hashing using bcrypt

Login authentication with secure verification

Account lock after 3 consecutive failed login attempts

Password visibility toggle (Show / Hide password)

🛡️ Attack Prevention

Brute-force attack prevention

Failed login attempt tracking

Automatic account locking

IP address logging for every login attempt

📊 Admin Dashboard

Displays all login attempts

Shows:

Username

Timestamp

Login status (Success / Failed)

IP address

AI Risk Level

Real-time data fetched from backend

🤖 AI-Based Fraud Detection (Python + ML)

AI model analyzes login behavior

Risk factors include:

Number of failed attempts

Login frequency

New or changed IP address

Outputs Risk Level: LOW / HIGH

Integrated with Node.js backend using REST API

🧠 Tech Stack

Frontend: HTML, CSS, JavaScript

Backend: Node.js, Express.js

Security: bcrypt, CORS

AI / ML: Python, Flask, NumPy

Data Storage: JSON-based (users & logs)

Version Control: Git & GitHub

🏗️ Project Architecture
SecureLoginSystem/
│
├── client/
│   ├── index.html
│   ├── dashboard.html
│   ├── style.css
│   └── script.js
│
├── server/
│   ├── server.js
│   ├── users.json
│   ├── logs.json
│   └── package.json
│
├── server/ai/
│   ├── predict.py
│   └── model.py
│
├── .gitignore
└── README.md

⚙️ Installation & Setup
🔹 Prerequisites

Node.js (v18+)

Python (v3.10+)

Git

🔹 Backend Setup (Node.js)
cd server
npm install
node server.js


Server runs at:

http://localhost:3000

🔹 AI Server Setup (Python)
cd server/ai
pip install flask numpy
python predict.py


AI server runs at:

http://127.0.0.1:5000

🔹 Frontend Setup

Open index.html using Live Server in VS Code
OR

Open directly in browser

📌 API Endpoints
Method	Endpoint	Description
POST	/register	Register new user
POST	/login	Login with AI risk check
GET	/logs	Fetch login logs
🧪 AI Risk Detection Logic
Condition	Risk
New IP + failed attempts	HIGH
Multiple failed logins	HIGH
Normal login behavior	LOW

The system uses a hybrid rule + ML-based approach, making it scalable for real-world use.

🔮 Future Enhancements

JWT-based authentication

Email alerts for suspicious logins

Role-based access control

Database integration (MongoDB / PostgreSQL)

Real ML model training with datasets

Deployment on cloud (AWS / Render)

👩‍💻 Author

Ayman Ayesha
Computer Science Engineering
Cyber Security & IoT

📌 GitHub: https://github.com/ayman-ayesha17

⭐ Why this project stands out

Combines Cybersecurity + AI

Solves a real-world security problem

Industry-inspired architecture

Strong placement and resume value
