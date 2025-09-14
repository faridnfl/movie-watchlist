const search = document.getElementById("searchMovie");
const searchBtn = document.getElementById("searchBtn");
const movieContainer = document.querySelector(".movie-list")
const movieList = document.querySelector(".movie-list")
const watchlistContainer = document.querySelector(".watchlist-list")

let watchlist = JSON.parse(localStorage.getItem("watchlist")) || [];

function watchlistRender(watchlist) {
    console.log((watchlist))

    let watchlistHtml = []

    if(watchlist.length >= 1) {
        document.querySelector(".watchlist-container").style.display = "none"
        watchlistHtml = watchlist.map(e => {
            return `
                <div class="movie">
                    <div>
                        <img src="${e.Poster}">
                    </div>
                    <div class="desc">
                        <p><span class="grey">Title</span><span> ${e.Title}</span></p>
                        <p><span class="grey">Type</span><span> ${e.Type}</span></p>
                        <p><span class="grey">Year</span><span> ${e.Year}</span></p>
                        <p><span class="grey">imdbID</span><span> ${e.imdbID}</span></p>
                        <div class="remove" data-id="${e.imdbID}">
                            <img src="../public/minus-logo.png">
                            <p>Remove</p>
                        </div>
                    </div>
                </div>
            `
        })
    }

    if(watchlistHtml.length >= 1) {
        watchlistContainer.innerHTML = watchlistHtml.join("")
    }

    if(watchlist.length == 0) {
        watchlistContainer.innerHTML = ""
        document.querySelector(".watchlist-container").style.display = "flex"
    }
}

function deleteWatchlist(e) {
    const imdbIDRemove = e.target.closest(".remove").dataset.id

    watchlist = watchlist.filter(e => e.imdbID !== imdbIDRemove)

    localStorage.setItem("watchlist", JSON.stringify(watchlist))

    watchlistRender(watchlist);
}


watchlistRender(watchlist)

watchlistContainer.addEventListener("click", deleteWatchlist)