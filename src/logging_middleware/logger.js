let TOKEN = "";

export const setToken = (token) => {
  TOKEN = token;
};

export const Log = async (stack, level, pkg, message) => {
  try {
    await fetch("http://localhost:5000/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${TOKEN}`
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message
      })
    });
  } catch (error) {
    console.error("Logging failed:", error);
  }
};