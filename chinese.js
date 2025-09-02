const recipes = [
  {
    title: "Kung Pao Chicken",
    image: "images/kungpao.jpg",
    description: "Spicy stir-fried chicken with peanuts and vegetables.",
    type: "nonveg",
    ingredients: ["Chicken", "Peanuts", "Bell peppers", "Chili peppers", "Soy sauce"],
    instructions: "Stir-fry chicken, add veggies and sauce, finish with peanuts."
  },
  {
    title: "Fried Rice",
    image: "images/friedrice.jpg",
    description: "Classic fried rice with mixed vegetables.",
    type: "nonveg",
    ingredients: ["Rice", "Carrots", "Peas", "Eggs", "Soy sauce"],
    instructions: "Cook rice, stir-fry with veggies and eggs, season and serve."
  },
    {
    title: "Vegetable Fried Rice",
    image: "images/vegetablefriedrice.jpg",
    description: "Wok-tossed rice with vegetables, soy sauce, and spring onions.",
    type: "veg",
    ingredients: ["Cooked rice", "Carrots", "Peas", "Spring onions", "Soy sauce", "Garlic"],
    instructions: "Stir-fry vegetables, add rice, soy sauce, and toss until well mixed."
  },
  {
    title: "Sweet and Sour Pork",
    image: "images/sweetandsourpork.jpg",
    description: "Crispy pork tossed in a tangy sweet and sour sauce with peppers and pineapple.",
    type: "non-veg",
    ingredients: ["Pork", "Pineapple", "Bell peppers", "Onion", "Vinegar", "Sugar", "Soy sauce"],
    instructions: "Fry pork until crispy, stir-fry with vegetables, add sauce, toss until coated."
  },
  {
    title: "Chow Mein",
    image: "images/chowmein.jpg",
    description: "Stir-fried noodles with vegetables and soy-based sauce.",
    type: "veg",
    ingredients: ["Noodles", "Cabbage", "Carrots", "Bean sprouts", "Soy sauce", "Garlic", "Ginger"],
    instructions: "Boil noodles, stir-fry with vegetables and sauce until combined."
  },
  {
    title: "Mapo Tofu",
    image: "images/mapotofu.jpg",
    description: "Spicy Sichuan dish of tofu simmered in chili bean sauce with minced meat.",
    type: "non-veg",
    ingredients: ["Tofu", "Minced pork", "Chili bean paste", "Garlic", "Ginger", "Soy sauce"],
    instructions: "Cook pork with chili paste, add tofu cubes, simmer until flavors combine."
  },
  {
    title: "Spring Rolls",
    image: "images/springrolls.jpg",
    description: "Crispy rolls stuffed with vegetables or meat, served with dipping sauce.",
    type: "veg",
    ingredients: ["Spring roll wrappers", "Cabbage", "Carrots", "Bean sprouts", "Soy sauce"],
    instructions: "Prepare filling, wrap in spring roll sheets, deep-fry until golden."
  },
  {
    title: "Hot and Sour Soup",
    image: "images/hotandsoursoup.jpg",
    description: "Spicy and tangy soup with vegetables, tofu, and mushrooms.",
    type: "veg",
    ingredients: ["Mushrooms", "Tofu", "Carrots", "Soy sauce", "Vinegar", "Pepper", "Cornstarch"],
    instructions: "Cook vegetables and tofu in broth, season with soy, vinegar, and pepper."
  },
  {
    title: "Dim Sum Dumplings",
    image: "images/dimsum.jpg",
    description: "Steamed dumplings filled with vegetables or meat, served with dipping sauce.",
    type: "veg",
    ingredients: ["Dumpling wrappers", "Cabbage", "Mushrooms", "Carrots", "Soy sauce", "Ginger"],
    instructions: "Prepare filling, wrap in dumpling wrappers, steam until cooked."
  },
  {
    title: "General Tso’s Chicken",
    image: "images/generaltsochicken.jpg",
    description: "Crispy chicken tossed in a sweet-spicy soy-based sauce.",
    type: "non-veg",
    ingredients: ["Chicken", "Cornstarch", "Soy sauce", "Vinegar", "Garlic", "Chili"],
    instructions: "Fry chicken pieces, toss in sweet-spicy sauce until coated."
  },
  {
    title: "Sesame Balls (Jian Dui)",
    image: "images/sesameballs.jpg",
    description: "Golden fried glutinous rice balls filled with sweet red bean paste.",
    type: "sweet",
    ingredients: ["Glutinous rice flour", "Red bean paste", "Sesame seeds", "Sugar", "Oil"],
    instructions: "Make dough, fill with bean paste, coat with sesame seeds, deep-fry until golden."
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