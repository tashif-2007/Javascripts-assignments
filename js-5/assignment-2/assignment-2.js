const form = document.querySelector("form");

form.addEventListener("submit", async function(evnt){
    const fetch_data = await fetch(`https://api.tvmaze.com/search/shows?q=${document.querySelector("#query").value}`);
    evnt.preventDefault();
    const load_data = await fetch_data.json();
    console.log(load_data);
});