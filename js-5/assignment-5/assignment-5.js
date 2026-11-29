async function getJoke() {
    const fetch_data = await fetch("https://api.chucknorris.io/jokes/random");

    const load_data = await fetch_data.json();

    console.log(load_data.value);
}

getJoke();