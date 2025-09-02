import fetch from "node-fetch";

const url = "https://maslamcash-be.icreativelabs.com/api/authenticate";

async function login() {
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json",
      "X-Nonce": "abc123" // <- wajib, bebas string random
    },
    body: JSON.stringify({
      username: "superadmin",
      password: "Superadmin789@",
      token: "string",
      otp: "string"
    })
  });

  console.log("Status:", res.status);
  const data = await res.json();
  console.log("Response:", data);
}

login();
