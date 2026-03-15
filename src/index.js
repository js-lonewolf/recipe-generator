function displayRecipe(response) {
  console.log("recipe generated");

  new Typewriter("#recipe", {
    strings: response.data.answer,
    autoStart: true,
    delay: 1,
    cursor: "",
  });
}

function generateRecipe(event) {
  event.preventDefault();
  let instructionsInput = document.querySelector("#user-instructions");

  const apiKey = "dft10323o6d9fb991fa39c38200b574f";
  let prompt = `User instructions: Generate a recipe about ${instructionsInput.value}`;
  let context =
    "You're an expert Michelin Chef and love to share simple yet delicious recipe from all over the world. Your mission is to generate a compact recipe and separate each line and the title with a <br />. Make sure to follow the user instructions. Sign the recipe with '👩🏻‍🍳 ~Your Chef Livinda' inside a <strong>element";
  const apiURL = `https://api.shecodes.io/ai/v1/generate?prompt=${prompt}&context=${context}&key=${apiKey}`;

  let recipeElement = document.querySelector("#recipe");
  recipeElement.classList.remove("hidden");
  recipeElement.innerHTML = `<div class="generating">⏳ Generating a ${instructionsInput.value} recipe</div>`;

  console.log("Generating recipe");
  console.log(`Prompt: ${prompt}`);
  console.log(`Context: ${context}`);
  axios
    .get(apiURL)
    .then((response) => {
      displayRecipe(response);
    })
    .catch((error) => {
      console.error("Error generating recipe:", error);
    });
}

let recipeFormElement = document.querySelector("#recipe-generator-form");
recipeFormElement.addEventListener("submit", generateRecipe);
