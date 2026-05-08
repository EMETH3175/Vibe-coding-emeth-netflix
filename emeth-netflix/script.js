const API_KEY = "be21fe1015d1429409e99d01a04c4080";
const API_URL = `https://api.themoviedb.org/3/movie/now_playing?api_key=${API_KEY}&language=ko-KR&page=1`;
const IMAGE_BASE_URL = "https://image.tmdb.org/t/p/w500";

const movieListEl = document.getElementById("movie-list");
const statusMessageEl = document.getElementById("status-message");

function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const poster = document.createElement("img");
  poster.className = "movie-poster";
  poster.alt = `${movie.title} 포스터`;
  poster.loading = "lazy";
  poster.src = movie.poster_path
    ? `${IMAGE_BASE_URL}${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  const title = document.createElement("h3");
  title.className = "movie-title";
  title.textContent = movie.title;

  card.append(poster, title);
  return card;
}

async function loadNowPlayingMovies() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();
    const movies = data.results ?? [];

    movieListEl.innerHTML = "";
    movies.forEach((movie) => {
      movieListEl.appendChild(createMovieCard(movie));
    });

    statusMessageEl.textContent = movies.length
      ? `총 ${movies.length}개의 현재 상영 영화`
      : "표시할 영화가 없습니다.";
  } catch (error) {
    console.error("영화 목록 조회 실패:", error);
    statusMessageEl.textContent = "영화 정보를 불러오지 못했습니다. API 키와 네트워크를 확인해 주세요.";
  }
}

loadNowPlayingMovies();
