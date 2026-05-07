const btn = document.getElementById("btn");
const resultDiv = document.getElementById("result");

btn.addEventListener("click", async () => {
  let topic = document.getElementById("topic").value;

  if (!topic) {
    alert("Please enter a topic");
    return;
  }

  const API_KEY = "AIzaSyBBPB08Bd8PFCkH10_iFZI-kSekas3j-ec";

  const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

  const prompt = `Generate 2 simple questions with answers about ${topic}.
Return in this format:
Q1: ...
A1: ...
Q2: ...
A2: ...`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    const data = await response.json();

    const text = data.candidates[0].content.parts[0].text;

    resultDiv.innerText = text;

  } catch (error) {
    console.error(error);
    resultDiv.innerText = "Error fetching data";
  }
});