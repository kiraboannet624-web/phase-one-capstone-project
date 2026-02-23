import { getFavorites, removeFavorite } from "./favorites.js";
import { renderBooks } from "./ui.js";

const favoritesGrid = document.getElementById("favorites-grid");
const emptyState = document.getElementById("empty-favorites");
const countLabel = document.getElementById("favorites-count");

function renderFavoritesPage() {
  const favorites = getFavorites();
  countLabel.textContent = `${favorites.length} favorite book(s)`;

  if (favorites.length === 0) {
    favoritesGrid.innerHTML = "";
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  renderBooks(favoritesGrid, favorites, true);
}

favoritesGrid.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action='favorite']");
  if (!button) return;

  const card = button.closest("article[data-book-key]");
  const key = card?.dataset.bookKey;
  if (!key) return;

  removeFavorite(key);
  renderFavoritesPage();
});

renderFavoritesPage();
