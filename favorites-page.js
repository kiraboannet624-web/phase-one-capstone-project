import { getFavorites, removeFavorite } from "./favorites.js";
import { renderBooks } from "./ui.js";

const favoritesGrid = document.getElementById("favorites-grid");
const emptyState = document.getElementById("empty-favorites");
const countLabel = document.getElementById("favorites-count");

function refreshFavorites() {
  const favorites = getFavorites();
  renderBooks(favoritesGrid, favorites, true);

  emptyState.classList.toggle("hidden", favorites.length !== 0);
  countLabel.textContent = `${favorites.length} favorite book(s)`;
}

favoritesGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='favorite']");
  if (!button) return;

  const card = button.closest("article[data-book-key]");
  const key = card?.dataset.bookKey;
  if (!key) return;

  removeFavorite(key);
  refreshFavorites();
});

refreshFavorites();
