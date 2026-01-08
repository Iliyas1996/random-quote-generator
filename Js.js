const button = document.getElementById("choose");
button.addEventListener("click", giveQuote);
async function getData() {
  const url = "https://dummyjson.com/quotes/random";
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }
    const result = await response.json();
    console.log(typeof result);
    return `❝ ${result.quote} ❞ — ${result.author}`;
  } catch (error) {
    console.error("Error: ", error);
  }
}

async function giveQuote() {
  const quote = await getData();
  document.getElementById("output").innerHTML = quote;
}
