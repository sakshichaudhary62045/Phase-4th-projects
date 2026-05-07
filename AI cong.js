// 🔹 Call AI API

async function callAI(prompt) {
const API_KEY = "AIzaSyBBPB08Bd8PFCkH10_iFZI-kSekas3j-ec";

const url = `https://generativelanguage.googleapis.com/v1/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;  try {
    const res = await fetch(url, {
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

    console.log("Status:", res.status);

    if (!res.ok) {
      const err = await res.text();
      console.log(err);
      return "API Error: " + res.status;
    }

    const data = await res.json();
    console.log(data);

    return data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";

  } catch (err) {
    return "Error: " + err.message;
  }
}


//Common Handler (ONLY ONE)
async function handleAI(prompt) {
  const result = document.getElementById("result");
  result.innerText = "Thinking... 🤔";

  try {
    let reply = await callAI(prompt);  
    result.innerText = reply;
  } catch (error) {
    result.innerText = "Something went wrong!";
    console.log(error);
  }
}


// Ask Anything
function askAI() {
  let input = document.getElementById("userInput").value.trim();

  if (input === "") {
    document.getElementById("result").innerText = "Enter something!";
    return;
  }

  handleAI(input);
}


//Summarize
function summarize() {
  let input = document.getElementById("userInput").value.trim();

  if (input === "") {
    document.getElementById("result").innerText = "Enter text to summarize!";
    return;
  }

  handleAI("Summarize this text: " + input);
}


//Ideas
function getIdeas() {
  let input = document.getElementById("userInput").value.trim();

  if (input === "") {
    document.getElementById("result").innerText = "Enter a topic!";
    return;
  }

  handleAI("Give creative ideas about: " + input);
}


//Definition
function defineWord() {
  let input = document.getElementById("userInput").value.trim();

  if (input === "") {
    document.getElementById("result").innerText = "Enter a word!";
    return;
  }

  handleAI("Define this in simple words: " + input);
}


//Clear Output
function clearResult() {
  document.getElementById("result").innerText = "";
  document.getElementById("userInput").value = "";
}