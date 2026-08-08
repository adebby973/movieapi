const moviename = document.getElementById("name");
const moviedis = document.getElementById("display");

async function getmovie() {
  try {
    const name = moviename.value.toLowerCase().trim();

    if (!name) {
      alert("Please input a movie name");
      return;
    }

    const response = await fetch(
      `https://omdbapi.com/?s=${name}&apikey=2ac3b81b`,
    );
    const data = await response.json();
    
    // 1. CLEAR previous results before appending new ones
    moviedis.innerHTML = "";

    if (data.Search) {
      // 2. Unhide the element using your grid layout styling
      moviedis.style.display = "grid";
      
      data.Search.forEach((movie) => {
        // Fallback placeholder image if poster is broken or missing
        const posterImg = movie.Poster !== "N/A" ? movie.Poster : "https://placeholder.com";
        
        moviedis.innerHTML += `
            <div>
                <img src="${posterImg}" alt="${movie.Title}" />
                <h2>${movie.Title}</h2>
                <p>${movie.Year}</p>
                <p>${movie.Type}</p>
            </div>
        `;
      });
    } else {
      // 3. Fallback unhide if nothing is found
      moviedis.style.display = "block";
      moviedis.innerHTML = "<p style='text-align:center; color:#ef4444;'>No movies found. Try another search.</p>";
    }
  } catch (err) {
    console.error(err);
  }
}
