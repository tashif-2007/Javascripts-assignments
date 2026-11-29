const form = document.querySelector("form");
const results = document.querySelector("#results");

form.addEventListener("submit", async function(evnt) {
    evnt.preventDefault();

    const fetch_data = await fetch(`https://api.tvmaze.com/search/shows?q=${document.querySelector("#query").value}`);

    const load_data = await fetch_data.json();

    results.innerHTML = "";

    for (const tvShow of load_data) {

        const article = document.createElement("article");

        const name = document.createElement("h2");
        name.textContent = tvShow.show.name;

        const link = document.createElement("a");
        link.href = tvShow.show.url;
        link.textContent = tvShow.show.url;
        link.target = "_blank";

        const img = document.createElement("img");

        if (tvShow.show.image) {
            img.src = tvShow.show.image.medium;
        } else {
            img.src = "https://placehold.co/210x295?text=Not%20Found";
        }

        img.alt = tvShow.show.name;

        const summary = document.createElement("div");
        summary.innerHTML = tvShow.show.summary || "";

        article.appendChild(name);
        article.appendChild(link);
        article.appendChild(img);
        article.appendChild(summary);

        results.appendChild(article);
    }
});