const recipes = [
  {
    title: "Tacos",
    image: "images/tacos.jpg",
    description: "Corn tortillas filled with seasoned meat and fresh toppings.",
    type: "nonveg",
    ingredients: ["Tortillas", "chicken", "Lettuce", "Tomato", "Cheese"],
    instructions: "Cook meat, fill tortillas, add toppings, and serve."
  },
  {
    title: "Guacamole",
    image: "images/guacamole.jpg",
    description: "Creamy avocado dip with lime, onion, and cilantro.",
    type: "veg",
    ingredients: ["Avocado", "Lime", "Onion", "Cilantro", "Salt"],
    instructions: "Mash avocado, mix with other ingredients, serve chilled."
  },
   {
    title: "Enchiladas",
    image: "images/enchiladas.jpg",
    description: "Tortillas rolled with filling, topped with chili sauce and cheese.",
    type: "veg",
    ingredients: ["Corn tortillas", "Cheese", "Beans/Chicken", "Enchilada sauce", "Onion"],
    instructions: "Fill tortillas, roll, place in baking dish, cover with sauce and cheese, bake."
  },
  {
    title: "Chiles Rellenos",
    image: "images/chilesrellenos.jpg",
    description: "Roasted poblano peppers stuffed with cheese and fried in egg batter.",
    type: "veg",
    ingredients: ["Poblano peppers", "Cheese", "Eggs", "Flour", "Tomato sauce"],
    instructions: "Roast peppers, stuff with cheese, dip in egg batter, fry, serve with tomato sauce."
  },
  {
    title: "Chicken Quesadilla",
    image: "images/chickenquesadilla.jpg",
    description: "Grilled tortilla filled with chicken, cheese, and spices.",
    type: "non-veg",
    ingredients: ["Flour tortillas", "Chicken", "Cheese", "Onion", "Bell peppers", "Spices"],
    instructions: "Fill tortilla with chicken and cheese, fold, grill until golden and melty."
  },
  {
    title: "Churros",
    image: "images/churros.jpg",
    description: "Crispy fried dough sticks rolled in cinnamon sugar, served with chocolate.",
    type: "sweet",
    ingredients: ["Flour", "Butter", "Sugar", "Cinnamon", "Eggs", "Chocolate sauce"],
    instructions: "Make dough, pipe into hot oil, fry until golden, coat in cinnamon sugar, serve with chocolate."
  },
  {
  title: "Vegetarian Tamales",
  image: "images/vegetariantamales.jpg",
  description: "Steamed corn dough pockets filled with beans, cheese, or vegetables wrapped in corn husks.",
  type: "veg",
  ingredients: ["Masa harina", "Corn husks", "Black beans", "Cheese", "Vegetables", "Chili sauce"],
  instructions: "Prepare masa dough, fill with beans/veggies and cheese, wrap in husks, steam until cooked."
},
{
  title: "Vegetarian Pozole",
  image: "images/vegetarianpozole.jpg",
  description: "Traditional hominy soup made with vegetables and chili broth, served with fresh toppings.",
  type: "veg",
  ingredients: ["Hominy", "Vegetable broth", "Onion", "Garlic", "Zucchini", "Chili peppers", "Cabbage"],
  instructions: "Cook hominy in vegetable broth with spices, add vegetables, serve with cabbage, lime, and radish."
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