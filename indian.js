const recipes = [
  {
    title: "Paneer Butter Masala",
    image: "images/pannerbuttermasala.jpg",
    description: "Creamy paneer curry in a rich tomato gravy.",
    type: "veg",
    ingredients: ["200g paneer", "2 cups tomato puree", "Butter", "Spices"],
    instructions: "Cook gravy, add paneer, simmer, and serve with naan."
  },
  {
    title: "Masala Dosa",
    image: "images/masaladosa.jpg",
    description: "Crispy rice crepe filled with spicy potato masala.",
    type: "veg",
    ingredients: ["Dosa batter", "Potatoes", "Onion", "Spices"],
    instructions: "Prepare filling, spread on dosa, roll and serve."
  },
  {
    title: "Chicken Biryani",
    image: "images/chickenbiryani.jpg",
    description: "Aromatic basmati rice layered with spiced chicken and cooked to perfection.",
    type: "non-veg",
    ingredients: ["Basmati rice", "Chicken", "Yogurt", "Onion", "Spices", "Mint"],
    instructions: "Marinate chicken, cook rice separately, layer with chicken masala, and steam."
  },
  {
    title: "Chole Bhature",
    image: "images/chole.jpg",
    description: "Spicy chickpea curry served with deep-fried fluffy bread.",
    type: "veg",
    ingredients: ["Chickpeas", "Onion", "Tomatoes", "Spices", "Flour", "Yogurt"],
    instructions: "Cook chickpeas with spicy gravy, prepare dough, roll and deep-fry bhature."
  },
  {
    title: "Mutton Rogan Josh",
    image: "images/muttonrogan.jpg",
    description: "Kashmiri-style slow-cooked lamb curry in aromatic spices.",
    type: "non-veg",
    ingredients: ["Mutton", "Yogurt", "Onion", "Ginger", "Garlic", "Kashmiri spices"],
    instructions: "Marinate mutton, cook with yogurt and spices, simmer until tender."
  },
  {
    title: "Idli Sambar",
    image: "images/idli.jpg",
    description: "Steamed rice cakes served with tangy lentil and vegetable stew.",
    type: "veg",
    ingredients: ["Idli batter", "Toor dal", "Tamarind", "Vegetables", "Spices"],
    instructions: "Steam idlis, cook sambar with lentils, tamarind, and vegetables, serve hot."
  },
  {
    title: "Aloo Paratha",
    image: "images/aalooparatha.jpg",
    description: "Stuffed wheat flatbread filled with spiced mashed potatoes.",
    type: "veg",
    ingredients: ["Wheat flour", "Potatoes", "Onion", "Green chili", "Spices"],
    instructions: "Prepare dough, stuff with potato masala, roll and cook on tawa with ghee."
  },
  {
    title: "Butter Chicken",
    image: "images/butterchicken.jpg",
    description: "Creamy tomato gravy with marinated grilled chicken pieces.",
    type: "non-veg",
    ingredients: ["Chicken", "Yogurt", "Butter", "Tomatoes", "Cream", "Spices"],
    instructions: "Marinate chicken, grill, prepare tomato gravy with butter, add chicken and cream."
  },
  {
    title: "Pav Bhaji",
    image: "images/pavbhaji.jpg",
    description: "Spicy mashed vegetable curry served with butter-toasted bread rolls.",
    type: "veg",
    ingredients: ["Potatoes", "Cauliflower", "Peas", "Tomatoes", "Onion", "Pav bhaji masala"],
    instructions: "Cook and mash vegetables with spices, serve with buttered pav."
  },
  {
    title: "Fish Curry",
    image: "images/fish.jpg",
    description: "Tangy and spicy fish curry with coconut and tamarind.",
    type: "non-veg",
    ingredients: ["Fish", "Coconut milk", "Tamarind", "Onion", "Spices"],
    instructions: "Marinate fish, cook onion-spice base, add tamarind and coconut milk, simmer."
  },
  {
    title: "Samosa",
    image: "images/samosa.jpg",
    description: "Deep-fried pastry pockets stuffed with spiced potatoes and peas.",
    type: "veg",
    ingredients: ["Flour", "Potatoes", "Peas", "Onion", "Spices"],
    instructions: "Prepare filling, make dough, stuff, shape into triangles, and deep-fry."
  },
  {
    title: "Dal Tadka",
    image: "images/daltadka.jpg",
    description: "Yellow lentils cooked and tempered with ghee, garlic, and spices.",
    type: "veg",
    ingredients: ["Toor dal", "Onion", "Tomatoes", "Garlic", "Spices", "Ghee"],
    instructions: "Cook dal, prepare tempering with ghee and spices, pour over dal and serve."
  },
  {
    title: "Hyderabadi Biryani",
    image: "images/hyderabadibiryani.jpg",
    description: "Dum-cooked rice layered with spiced marinated meat.",
    type: "non-veg",
    ingredients: ["Basmati rice", "Mutton/Chicken", "Yogurt", "Fried onion", "Spices"],
    instructions: "Marinate meat, layer with rice and fried onions, dum-cook until done."
  },
  {
    title: "Palak Paneer",
    image: "images/palakpaneer.jpg",
    description: "Paneer cubes cooked in smooth spinach gravy with spices.",
    type: "veg",
    ingredients: ["Paneer", "Spinach", "Onion", "Tomatoes", "Garlic", "Spices"],
    instructions: "Blanch spinach, blend to puree, cook with spices, add paneer cubes and simmer."
  },
  {
    title: "Vada Pav",
    image: "images/vadapav.jpg",
    description: "Mumbai-style spicy potato fritter served in a pav with chutneys.",
    type: "veg",
    ingredients: ["Potatoes", "Besan", "Pav", "Garlic chutney", "Green chili"],
    instructions: "Make potato filling, dip in besan batter, deep-fry, serve inside pav with chutneys."
  },
  {
    title: "Rajma Chawal",
    image: "images/rajmachawal.jpg",
    description: "Red kidney bean curry served with steamed rice.",
    type: "veg",
    ingredients: ["Rajma beans", "Onion", "Tomatoes", "Ginger-garlic paste", "Spices"],
    instructions: "Cook rajma, prepare onion-tomato masala, simmer together, serve with rice."
  },
  {
    title: "Tandoori Chicken",
    image: "images/tandoorichicken.jpg",
    description: "Char-grilled chicken marinated in yogurt and spices.",
    type: "non-veg",
    ingredients: ["Chicken", "Yogurt", "Lemon juice", "Spices"],
    instructions: "Marinate chicken, cook in tandoor/oven until smoky and tender."
  },
  {
    title: "Pani Puri",
    image: "images/panipuri.jpg",
    description: "Crispy puris filled with spicy tangy water, potato, and chickpeas.",
    type: "veg",
    ingredients: ["Puris", "Potatoes", "Chickpeas", "Tamarind water", "Spices"],
    instructions: "Prepare flavored water, stuff puris with potato and chickpeas, serve immediately."
  },
  {
    title: "Baingan Bharta",
    image: "images/bainganbharta.jpg",
    description: "Smoky mashed eggplant cooked with onion, tomatoes, and spices.",
    type: "veg",
    ingredients: ["Eggplant", "Onion", "Tomatoes", "Garlic", "Green chili", "Spices"],
    instructions: "Roast eggplant, mash, cook with onion-tomato masala and spices."
  },
  {
    title: "Malai Kofta",
    image: "images/malaikofta.jpg",
    description: "Fried paneer-potato dumplings in rich creamy tomato gravy.",
    type: "veg",
    ingredients: ["Paneer", "Potatoes", "Cashews", "Tomatoes", "Cream", "Spices"],
    instructions: "Make kofta balls, fry, prepare creamy gravy, add koftas before serving."
  },
  {
    title: "Kadhi Pakora",
    image: "images/kadhipakora.jpg",
    description: "Tangy yogurt-based curry with gram flour fritters.",
    type: "veg",
    ingredients: ["Yogurt", "Besan", "Onion", "Spices", "Curry leaves"],
    instructions: "Prepare yogurt-besan curry, fry pakoras, add to simmering kadhi."
  },
  {
    title: "Keema Matar",
    image: "images/keemamatar.jpg",
    description: "Spicy minced mutton curry with green peas.",
    type: "non-veg",
    ingredients: ["Minced mutton", "Green peas", "Onion", "Tomatoes", "Spices"],
    instructions: "Cook keema with onion-tomato masala, add peas, simmer until cooked."
  },
  {
    title: "Gulab Jamun",
    image: "images/gulabjamun.jpg",
    description: "Soft deep-fried milk solids soaked in sugar syrup.",
    type: "veg",
    ingredients: ["Khoya", "Flour", "Sugar", "Cardamom", "Rose water"],
    instructions: "Make dough balls, deep-fry until golden, soak in sugar syrup."
  },
  {
    title: "Jalebi",
    image: "images/jalebi.jpg",
    description: "Crispy, spiral-shaped sweet soaked in saffron sugar syrup.",
    type: "veg",
    ingredients: ["Flour", "Yogurt", "Sugar", "Saffron", "Ghee"],
    instructions: "Make batter, pipe spirals into hot oil, fry, dip in sugar syrup."
  },
  {
    title: "Rasgulla",
    image: "images/rasgulla.jpg",
    description: "Soft spongy balls made from chenna and cooked in sugar syrup.",
    type: "veg",
    ingredients: ["Milk", "Lemon juice", "Sugar", "Cardamom"],
    instructions: "Prepare chenna, shape balls, cook in boiling sugar syrup until spongy."
  }
];

const container = document.getElementById("recipe-container");

recipes.forEach((recipe) => {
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

function toggleDetails(button) {
  const details = button.nextElementSibling;
  const isHidden = details.style.display === "none" || details.style.display === "";
  details.style.display = isHidden ? "block" : "none";
  button.textContent = isHidden ? "Hide Recipe" : "View Recipe";
}