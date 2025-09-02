// app/data/api.js
const BASE_URL = "https://maslamcash-be.icreativelabs.com/api";

let authToken = null;

async function login() {
  const res = await fetch(`${BASE_URL}/authenticate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "X-Nonce": "abc123" // random string
    },
    body: JSON.stringify({
      username: "superadmin",
      password: "Superadmin789@",
      token: "string",
      otp: "string"
    })
  });

  const data = await res.json();
  if (res.ok) {
    authToken = data.data.token;
    console.log("✅ Login success");
  } else {
    throw new Error("Login failed: " + JSON.stringify(data));
  }
}

export async function fetchAPI(endpoint) {
  if (!authToken) {
    await login();
  }

  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: {
      "Authorization": `Bearer ${authToken}`,
      "X-Nonce": "abc123"
    }
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`API Error ${res.status}: ${errText}`);
  }

  return await res.json();
}
