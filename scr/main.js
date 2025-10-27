// --- IMPORTANT ---
// Replace "YOUR_API_KEY" with your actual key from omdbapi.com
const API_KEY = "63186c78";
const API_URL = `https://www.omdbapi.com/?apikey=${63186c78}`;

// Get references to the HTML elements we need
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");
const movieContainer = document.getElementById("movieContainer");

// This function calls the OMDb API
async function searchMovie() {
  const movieName = searchInput.value.trim(); // Get text from input box

  // Check if the input is empty
  if (movieName === "") {
    movieContainer.innerHTML = `<p class="error">Please enter a movie name!</p>`;
    return;
  }

  try {
    // Show a loading message
    movieContainer.innerHTML = `<p class="placeholder-text">Searching...</p>`;

    // Fetch data from the API
    // We use '&t=' to search by title
    const response = await fetch(`${API_URL}&t=${movieName}`);
    const data = await response.json();

    // Check if the API returned an error (e.g., "Movie not found!")
    if (data.Response === "False") {
      movieContainer.innerHTML = `<p class="error">❌ ${data.Error}</p>`;
    } else {
      // If successful, show the movie details
      displayMovie(data);
    }
  } catch (error) {
    // Show a message if there's a network error
    movieContainer.innerHTML = `<p class="error">Something went wrong. Please try again.</p>`;
    console.error(error);
  }
}

// This function builds the HTML for the movie card
function displayMovie(movie) {
  // Use a placeholder image if no poster is available
  const poster =
    movie.Poster === "N/A"
      ? "https://via.placeholder.com/200x300.png?text=No+Poster"
      : movie.Poster;

  movieContainer.innerHTML = `
    <div class="movie">
      <h2>${movie.Title} (${movie.Year})</h2>
      <img src="${poster}" alt="${movie.Title} Poster">
      <p><strong>Genre:</strong> ${movie.Genre}</p>
      <p><strong>Rating:</strong> ⭐ ${movie.imdbRating}</p>
      <p><strong>Plot:</strong> ${movie.Plot}</p>
    </div>
  `;
}

// Add event listeners
// 1. Click the button to search
searchBtn.addEventListener("click", searchMovie);

// 2. Press "Enter" in the input box to search
searchInput.addEventListener("keyup", (event) => {
  if (event.key === "Enter") {
    searchMovie();
  }
});
