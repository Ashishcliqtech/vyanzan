const recipes = [
  {
    title: "Spaghetti Carbonara",
    image: "images/spaghetti.jpg",
    description: "Classic Roman pasta with eggs, cheese, pancetta, and pepper.",
    type: "nonveg",
    ingredients: ["Spaghetti", "Eggs", "Pancetta", "Parmesan", "Black Pepper"],
    instructions: "Cook pasta, mix with eggs and cheese, add pancetta, serve hot."
  },
  {
    title: "Margherita Pizza",
    image: "images/mpizza.jpg",
    description: "Traditional pizza with tomato, mozzarella, and basil.",
    type: "veg",
    ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Basil"],
    instructions: "Spread sauce, add cheese and basil, bake until golden."
  },
    {
    title: "Lasagna",
    image: "images/lasagna.jpg",
    description: "Layered pasta with meat sauce, béchamel, and cheese baked to perfection.",
    type: "non-veg",
    ingredients: ["Lasagna sheets", "Ground beef", "Tomato sauce", "Ricotta", "Mozzarella", "Parmesan"],
    instructions: "Layer pasta sheets with meat sauce and cheese, bake until golden and bubbly."
  },
  {
    title: "Fettuccine Alfredo",
    image: "images/Fettuccine Alfredo.jpg",
    description: "Rich pasta in creamy parmesan and butter sauce.",
    type: "veg",
    ingredients: ["Fettuccine", "Butter", "Parmesan cheese", "Cream", "Black pepper"],
    instructions: "Cook pasta, toss with butter, cream, and parmesan until smooth."
  },
  {
    title: "Risotto alla Milanese",
    image: "images/risottomilanese.jpg",
    description: "Creamy risotto flavored with saffron and parmesan.",
    type: "veg",
    ingredients: ["Arborio rice", "Saffron", "Butter", "Onion", "Parmesan", "White wine"],
    instructions: "Cook rice with broth, saffron, and butter, finish with parmesan."
  },
  {
    title: "Pasta Puttanesca",
    image: "images/pastaputtanesca.jpg",
    description: "Bold pasta with olives, capers, anchovies, and tomato sauce.",
    type: "non-veg",
    ingredients: ["Spaghetti", "Tomatoes", "Olives", "Capers", "Anchovies", "Garlic"],
    instructions: "Cook pasta, prepare sauce with anchovies, tomatoes, olives, capers, toss together."
  },
  {
    title: "Caprese Salad",
    image: "images/capresesalad.jpg",
    description: "Fresh salad of mozzarella, tomatoes, and basil drizzled with olive oil.",
    type: "veg",
    ingredients: ["Tomatoes", "Mozzarella", "Basil", "Olive oil", "Salt", "Pepper"],
    instructions: "Arrange tomato slices with mozzarella and basil, drizzle olive oil, season and serve."
  },
  {
    title: "Osso Buco",
    image: "images/ossobuco.jpg",
    description: "Slow-braised veal shanks in white wine and vegetable sauce.",
    type: "non-veg",
    ingredients: ["Veal shanks", "Carrots", "Celery", "Onion", "White wine", "Tomatoes"],
    instructions: "Sear veal, cook with vegetables, wine, and broth until tender."
  },
  {
    title: "Eggplant Parmesan",
    image: "images/eggplantparmesan.jpg",
    description: "Baked layers of breaded eggplant with tomato sauce and cheese.",
    type: "veg",
    ingredients: ["Eggplant", "Breadcrumbs", "Tomato sauce", "Mozzarella", "Parmesan"],
    instructions: "Fry breaded eggplant slices, layer with sauce and cheese, bake until golden."
  },
  {
    title: "Gnocchi al Pesto",
    image: "images/gnocchipesto.jpg",
    description: "Soft potato dumplings tossed in basil pesto sauce.",
    type: "veg",
    ingredients: ["Gnocchi", "Basil pesto", "Parmesan cheese", "Olive oil"],
    instructions: "Cook gnocchi, toss with basil pesto and parmesan."
  },
  {
    title: "Calzone",
    image: "images/calzone.jpg",
    description: "Folded pizza stuffed with cheese, tomato, and fillings of choice.",
    type: "veg",
    ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Ricotta", "Spinach"],
    instructions: "Fill dough with sauce and cheese, fold, seal edges, and bake."
  },
  {
    title: "Minestrone Soup",
    image: "images/minestronesoup.jpg",
    description: "Hearty vegetable soup with beans, pasta, and herbs.",
    type: "veg",
    ingredients: ["Carrots", "Celery", "Beans", "Tomatoes", "Pasta", "Herbs"],
    instructions: "Cook vegetables and beans in broth, add pasta and simmer."
  },
  {
    title: "Bruschetta",
    image: "images/bruschetta.jpg",
    description: "Grilled bread topped with tomatoes, garlic, basil, and olive oil.",
    type: "veg",
    ingredients: ["Bread", "Tomatoes", "Garlic", "Basil", "Olive oil"],
    instructions: "Toast bread, rub with garlic, top with tomato-basil mix."
  },
  {
    title: "Tiramisu",
    image: "images/tiramisu.jpg",
    description: "Classic Italian dessert of coffee-soaked ladyfingers layered with mascarpone cream.",
    type: "sweet",
    ingredients: ["breads", "Mascarpone", "Coffee", "Cocoa powder", "Eggs", "Sugar"],
    instructions: "Dip breads in coffee, layer with mascarpone cream, dust with cocoa, chill before serving."
  },
  {
    title: "Cannoli",
    image: "images/cannoli.jpg",
    description: "Crispy pastry tubes filled with sweet ricotta cream.",
    type: "sweet",
    ingredients: ["Cannoli shells", "Ricotta", "Sugar", "Chocolate chips", "Orange zest"],
    instructions: "Prepare ricotta filling, pipe into shells, dust with sugar."
  }
];

const container = document.getElementById("recipe-container");
recipes.forEach(recipe => {
  const card = document.createElement("div");
  card.className = "recipe-card";

  const dotClass = recipe.type === "veg" ? "veg-dot" : "nonveg-dot";

  card.innerHTML = `
    <img src="${recipe.image}" alt="${recipe.title}" />
    <div class="recipe-content">
       <h2>    <span class="dot ${dotClass}"></span> ${recipe.title}</h2>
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
function toggleDetails(button) {
  const details = button.nextElementSibling;
  const isHidden = details.style.display === "none" || details.style.display === "";
  details.style.display = isHidden ? "block" : "none";
  button.textContent = isHidden ? "Hide Recipe" : "View Recipe";
}