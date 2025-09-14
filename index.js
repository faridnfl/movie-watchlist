const search = document.getElementById("searchMovie");
const searchBtn = document.getElementById("searchBtn");
const movieContainer = document.querySelector(".movie-list")
const movieList = document.querySelector(".movie-list")
const watchlistContainer = document.querySelector(".watchlist-list")

let movieSearch = []
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];


async function renderMovie() {
    const movieTitle = search.value

    const res = await fetch(`https://www.omdbapi.com/?apikey=bf57995d&s=${movieTitle}&type=movie`)
    const data = await res.json()

    movieSearch = data.Search

    let movieHtml = ''

    movieHtml = data.Search.map(obj => {
        document.querySelector(".movie-container").style.display = "none"
        return `
            <div class="movie">
                <div>
                    <img src="${obj.Poster}">
                </div>
                <div class="desc">
                    <p><span class="grey">Title</span><span> ${obj.Title}</span></p>
                    <p><span class="grey">Type</span><span> ${obj.Type}</span></p>
                    <p><span class="grey">Year</span><span> ${obj.Year}</span></p>
                    <p><span class="grey">imdbID</span><span> ${obj.imdbID}</span></p>
                    <div class="add-watchlist" data-id="${obj.imdbID}">
                        <img src="./public/plus-icon.png">
                        <p>Watchlist</p>
                    </div>
                </div>
            </div>
        `
    })

    movieContainer.innerHTML = movieHtml.join("")


}

function addWatchlist(e) {
    const imdbIDPick = e.target.closest(".add-watchlist").dataset.id

    const matchMovie = movieSearch.find(e => {
        return e.imdbID == imdbIDPick
    })

    if(!watchlist.some(e => e.imdbID == imdbIDPick)) {
        watchlist.push(matchMovie)

        localStorage.setItem("watchlist", JSON.stringify(watchlist));
        console.log("Watchlist sekarang:", watchlist);
    }

}

searchBtn.addEventListener("click", renderMovie)
movieList.addEventListener("click", addWatchlist)