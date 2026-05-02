const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


app.post("/register", async (req, res) => {
  try {
    const response = await fetch("http://20.207.122.201/evaluation-service/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(req.body)
    });

    const text = await response.text();

    try {
      const data = JSON.parse(text);
      res.json(data);
    } catch {
      console.error("Register API returned non-JSON:", text);
      res.status(500).json({ error: "Invalid response from register API" });
    }

  } catch (err) {
    console.error("Register error:", err);
    res.status(500).json({ error: "Register failed" });
  }
});

// 🔹 AUTH
app.post("/auth", async (req, res) => {
  try {
    const response = await fetch("http://20.207.122.201/evaluation-service/auth", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(req.body)
    });

    const text = await response.text();

    try {
      const data = JSON.parse(text);
      res.json(data);
    } catch {
      console.error("Auth API returned non-JSON:", text);
      res.status(500).json({ error: "Invalid response from auth API" });
    }

  } catch (err) {
    console.error("Auth error:", err);
    res.status(500).json({ error: "Auth failed" });
  }
});


app.post("/logs", async (req, res) => {
  try {
    const response = await fetch("http://20.207.122.201/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": req.headers.authorization
      },
      body: JSON.stringify(req.body)
    });

    const text = await response.text();

    try {
      const data = JSON.parse(text);
      res.json(data);
    } catch {
      console.error("Logs API returned non-JSON:", text);
      res.status(500).json({ error: "Invalid response from logs API" });
    }

  } catch (err) {
    console.error("Logs error:", err);
    res.status(500).json({ error: "Logging failed" });
  }
});


app.get("/notifications", async (req, res) => {
  try {
    const response = await fetch(
      "http://20.207.122.201/evaluation-service/notifications",
      {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          "Authorization": req.headers.authorization
        }
      }
    );

    const text = await response.text();

    try {
      const data = JSON.parse(text);
      res.json(data);
    } catch {
      console.error("Notifications API returned non-JSON:", text);
      res.status(500).json({ error: "Invalid response from notifications API" });
    }

  } catch (err) {
    console.error("Notifications error:", err);
    res.status(500).json({ error: "Fetching notifications failed" });
  }
});


app.listen(5000, () => {
  console.log("Proxy server running on http://localhost:5000");
});