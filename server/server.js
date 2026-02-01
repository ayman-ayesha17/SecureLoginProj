const axios = require("axios");
const express = require("express");
const fs = require("fs");
const path = require("path");
const bcrypt = require("bcrypt");
const cors = require("cors");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// File paths
const usersPath = path.join(__dirname, "users.json");
const logsPath = path.join(__dirname, "logs.json");

// Ensure files exist
if (!fs.existsSync(usersPath)) fs.writeFileSync(usersPath, "{}");
if (!fs.existsSync(logsPath)) fs.writeFileSync(logsPath, "[]");

// Utility functions
function readUsers() {
  return JSON.parse(fs.readFileSync(usersPath));
}

function writeUsers(data) {
  fs.writeFileSync(usersPath, JSON.stringify(data, null, 2));
}

function readLogs() {
  return JSON.parse(fs.readFileSync(logsPath));
}

function writeLogs(data) {
  fs.writeFileSync(logsPath, JSON.stringify(data, null, 2));
}

// ================= REGISTER =================
app.post("/register", async (req, res) => {
  const username = req.body.username.trim();
  const password = req.body.password;

  const users = readUsers();

  const strongPassword =
    password.length >= 8 &&
    /[A-Z]/.test(password) &&
    /[a-z]/.test(password) &&
    /[0-9]/.test(password) &&
    /[@$!%*?&]/.test(password);

  if (!strongPassword) {
    return res.json({
      success: false,
      message:
        "Password must have 8+ chars, upper, lower, number & special char"
    });
  }

  if (users[username]) {
    return res.json({
      success: false,
      message: "User already exists"
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  users[username] = {
    password: hashedPassword,
    failedAttempts: 0,
    locked: false,
    lastIP: null
  };

  writeUsers(users);

  res.json({
    success: true,
    message: "Registered successfully"
  });
});

// ================= LOGIN =================
app.post("/login", async (req, res) => {
  const username = req.body.username.trim();
  const password = req.body.password;
  const ip =
    req.headers["x-forwarded-for"] ||
    req.socket.remoteAddress;

  const users = readUsers();
  const user = users[username];

  if (!user) {
    return res.json({
      success: false,
      message: "Invalid credentials"
    });
  }

  if (user.locked) {
    return res.json({
      success: false,
      message: "Account locked due to multiple failed attempts"
    });
  }

  const match = await bcrypt.compare(password, user.password);

  // ❌ WRONG PASSWORD
  if (!match) {
    user.failedAttempts += 1;

    if (user.failedAttempts >= 3) {
      user.locked = true;
    }

    users[username] = user;
    writeUsers(users);

    const logs = readLogs();
    logs.push({
      username,
      ip,
      status: "Failed login",
      time: new Date().toISOString()
    });
    writeLogs(logs);

    return res.json({
      success: false,
      message: "Invalid credentials"
    });
  }

  // ✅ CORRECT PASSWORD — AI STARTS HERE 🔥
  let aiRisk = "UNKNOWN";

  try {
    const aiResponse = await axios.post("http://127.0.0.1:5000/predict", {
      failed_attempts: user.failedAttempts,
      login_frequency: user.failedAttempts + 1,
      new_ip: user.lastIP && user.lastIP !== ip ? 1 : 0
    });

    aiRisk = aiResponse.data.risk;
  } catch (err) {
    console.log("AI server not reachable");
  }

  // Reset failed attempts
  user.failedAttempts = 0;
  user.lastIP = ip;
  users[username] = user;
  writeUsers(users);

  const logs = readLogs();
  logs.push({
    username,
    ip,
    status: "Login success",
    aiRisk,
    time: new Date().toISOString()
  });
  writeLogs(logs);

  res.json({
    success: true,
    message: "Login successful",
    aiRisk,
    ip
  });
});
app.get("/logs", (req, res) => {
  const logs = readLogs();
  res.json(logs);
});

// ================= START SERVER =================
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
