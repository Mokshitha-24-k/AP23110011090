export const registerUser = async (data) => {
  const res = await fetch("http://localhost:5000/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) throw new Error("Register failed");

  return res.json();
};

export const getAuthToken = async (data) => {
  const res = await fetch("http://localhost:5000/auth", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  });

  if (!res.ok) throw new Error("Auth failed");

  return res.json();
};


export const getNotifications = async (token) => {
  const res = await fetch("http://localhost:5000/notifications", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`
    }
  });

  if (!res.ok) throw new Error("Fetching notifications failed");

  return res.json();
};