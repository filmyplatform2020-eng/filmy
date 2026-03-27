const fetch = require("node-fetch");

const apiKey = "YOUR_OPENROUTER_API_KEY";

async function run() {
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "mistralai/mistral-7b-instruct:free",
      messages: [
        { role: "user", content: "write a short story about ram" }
      ]
    })
  });

  const data = await response.json();
  console.log(data.choices[0].message.content);
}

run();
