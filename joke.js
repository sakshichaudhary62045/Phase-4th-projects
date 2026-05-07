async function getJoke(){
 try{
    document.getElementById("joke").innerText = "😂 Loading joke...";
    let res = await fetch("https://official-joke-api.appspot.com/random_joke");
    let data = await res.json();

    document.getElementById("joke").innerHTML =   `<strong>${data.setup}</strong><br><br>😂 ${data.punchline}`;


 }catch (error) {
    document.getElementById("joke").innerText = "❌ Failed to load joke";
    console.log("Error:", error);
 }
}
