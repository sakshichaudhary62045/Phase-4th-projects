const API_KEY = "AIzaSyBBPB08Bd8PFCkH10_iFZI-kSekas3j-ec"; 

const btn = document.getElementById("btn");
const text = document.getElementById("affirmation");

async function getAffirmation() {
  let loadingTimer;

  try {
    
    loadingTimer = setTimeout(() => {
      text.innerText = "Loading...";
    }, 500); 

    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`;

    const res = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: "Give me single short, unique one-line positive affirmation" }
            ]
          }
        ]
      })
    });

    const data = await res.json();
    console.log(data)

    clearTimeout(loadingTimer); 

    if (!res.ok) {
      throw new Error(data.error?.message || "Error");
    }

    text.innerText =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No response 😢";

  } catch (err) {
    clearTimeout(loadingTimer);
    console.error(err);
    text.innerText = "Error fetching data 😢";
  }
}

btn.addEventListener("click", getAffirmation);