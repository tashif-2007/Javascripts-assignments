const form = document.querySelector("form");

form.addEventListener("submit", async function(evnt) {
    evnt.preventDefault();

    const query = document.querySelector("#query").value;

    const fetch_data = await fetch(`https://api.chucknorris.io/jokes/search?query=${encodeURIComponent(query)}`);

    const load_data = await fetch_data.json();

    document.querySelectorAll("article").forEach(article => article.remove());

    for (const joke of load_data.result) {

        const article = document.createElement("article");

        const p = document.createElement("p");
        p.textContent = joke.value;

        article.appendChild(p);

        document.body.appendChild(article);
    }
});