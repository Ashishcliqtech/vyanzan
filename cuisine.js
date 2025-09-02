let allRecipes = [];

fetch('data/recipes.json')
  .then(res => res.json())
  .then(data => {
    allRecipes = data;
    renderRecipes('all');
  });

function filterRecipes(cuisine) {
  renderRecipes(cuisine);
}

function renderRecipes(cuisine) {
  const container = document.getElementById("recipe-container");
  container.innerHTML = "";
  let recipesToShow = cuisine === 'all'
    ? allRecipes
    : allRecipes.filter(r => r.cuisine === cuisine);

  if (recipesToShow.length === 0) {
    container.innerHTML = "<p>No recipes found for this cuisine.</p>";
    return;
  }

  recipesToShow.forEach(recipe => {
    const card = document.createElement("div");
    card.className = "recipe-card";
    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.title}" />
      <div class="recipe-content">
        <h2>${recipe.title}</h2>
        <p>${recipe.description}</p>
        <button onclick="toggleDetails(this)">View Recipe</button>
        <div class="recipe-details" style="display:none;">
          <h3>Ingredients:</h3>
          <ul>${recipe.ingredients.map(ing => `<li>${ing}</li>`).join("")}</ul>
          <h3>Instructions:</h3>
          <p>${recipe.instructions}</p>
        </div>
      </div>
    `;
    container.appendChild(card);
  });
}

function toggleDetails(button) {
  const details = button.nextElementSibling;
  const isHidden = details.style.display === "none" || details.style.display === "";
  details.style.display = isHidden ? "block" : "none";
  button.textContent = isHidden ? "Hide Recipe" : "View Recipe";
}