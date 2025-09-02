// Sample recipe data
const recipes = [
  {
    title: "Classic Italian Pasta",
    image: "images/pasta.jpg",
    description: "A quick and easy pasta with tomato sauce and herbs.",
    type: "veg",
    ingredients: ["200g pasta", "2 cups tomato sauce", "1 tsp oregano", "Salt & pepper"],
    instructions: "Boil pasta. Heat sauce. Mix together. Garnish and serve."
  },
  {
    title: "Veggie Stir Fry",
    image: "images/veggie.jpg",
    description: "Colorful veggies stir-fried in soy and sesame sauce.",
    type: "veg",
    ingredients: ["Broccoli", "Carrots", "Bell peppers", "Soy sauce", "Sesame oil"],
    instructions: "Chop veggies. Stir-fry in sauce for 5–7 mins. Serve hot."
  },
  {
    title: "Avocado Toast",
    image: "images/avocado toast.jpg",
    description: "Creamy avocado on crispy toast – a breakfast favorite.",
    type: "veg",
    ingredients: ["2 slices bread", "1 ripe avocado", "Lemon juice", "Chili flakes"],
    instructions: "Toast bread. Mash avocado with lemon. Spread and top with chili flakes."
  }
];

// Render recipes
const container = document.getElementById("recipe-container");

recipes.forEach((recipe, index) => {
  const card = document.createElement("div");
  card.className = "recipe-card";

    const dotClass = recipe.type === "veg" ? "veg-dot" : "nonveg-dot";

  card.innerHTML = `
    <img src="${recipe.image}" alt="${recipe.title}" />
    
    <div class="recipe-content">
        <h2>    <span class="dot ${dotClass}"></span> ${recipe.title}</h2>  
      <p>${recipe.description}</p>
      <button onclick="toggleDetails(this)">View Recipe</button>
      <div class="recipe-details">
        <h3>Ingredients:</h3>
        <ul>
          ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join("")}
        </ul>
        <h3>Instructions:</h3>
        <p>${recipe.instructions}</p>
      </div>
    </div>
  `;

  container.appendChild(card);
});

// Toggle visibility
function toggleDetails(button) {
  const details = button.nextElementSibling;
  const isHidden = details.style.display === "none" || details.style.display === "";
  details.style.display = isHidden ? "block" : "none";
  button.textContent = isHidden ? "Hide Recipe" : "View Recipe";
}
