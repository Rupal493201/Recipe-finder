let lastMeals = [];

const fetchMeals = () => {
  const container = document.getElementById('meals-container');
  container.innerHTML = "Loading Meals...";
  const mealsName = document.querySelector('.search-input').value;

  let request = new XMLHttpRequest();
  request.open('GET', `https://www.themealdb.com/api/json/v1/1/search.php?s=${mealsName}`);
  request.send();

  request.addEventListener('load', () => {
    const responseData = JSON.parse(request.responseText);
    const meals = responseData.meals;

    if (!meals) {
      container.innerHTML = "No Meals Found!";
      document.getElementById('back-btn').style.display = "none";
      return;
    }

    lastMeals = meals;
    container.innerHTML = '';

    meals.forEach(meal => {
      const mealDiv = document.createElement('div');
      mealDiv.className = 'meal';
      mealDiv.innerHTML = `
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
        <div>
          <h3>${meal.strMeal}</h3>  
          <p><strong>Area:</strong> ${meal.strArea}</p>
        </div>
      `;
      mealDiv.addEventListener("click", () => {
        fetchRecipe(meal.idMeal);
      });
      container.appendChild(mealDiv);
    });

    document.getElementById('back-btn').style.display = "none";
  });
};

const fetchRecipe = (mealid) => {
  const container = document.getElementById("meals-container");
  container.innerHTML = "Loading Recipe...";

  let request = new XMLHttpRequest();
  request.open('GET', `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`);
  request.send();

  request.addEventListener("load", () => {
    const responseData = JSON.parse(request.responseText);
    const meal = responseData.meals[0];

    let ingredients = [];
    for (let i = 1; i <= 25; i++) {
      const ingredient = meal[`strIngredient${i}`];
      const measure = meal[`strMeasure${i}`];
      if (ingredient && ingredient.trim()) {
        ingredients.push(`<li>${ingredient} <span style="color:gray;">- ${measure}</span></li>`);
      }
    }

    container.innerHTML = `
      <div style="text-align:center; margin-bottom:20px;">
        <h2 style="margin-bottom:10px;">${meal.strMeal}</h2>
        <img src="${meal.strMealThumb}" alt="${meal.strMeal}" style="width:500px; height:400px; border-radius:12px;" />
        <p style="margin-top:10px;"><strong>Area:</strong> ${meal.strArea}</p>
      </div>

      <div style="display: flex; gap: 40px; justify-content: center; flex-wrap: wrap;">
        <div style="flex: 1; min-width: 300px;">
          <h3 style="border-bottom: 2px solid #ddd; padding-bottom: 5px;">Ingredients</h3>
          <ul style="list-style-type: disc; padding-left: 20px; font-size: 16px;">
            ${ingredients.join('')}
          </ul>
        </div>

        <div style="flex: 2; min-width: 300px;">
          <h3 style="border-bottom: 2px solid #ddd; padding-bottom: 5px;">Instructions</h3>
          <p style="line-height: 1.6; text-align: justify; font-size: 16px;">${meal.strInstructions}</p>
        </div>
      </div>
    `;

    document.getElementById('back-btn').style.display = "inline-block";
  });
};

document.querySelector('.search-btn').addEventListener("click", () => {
  fetchMeals();
});

document.getElementById('back-btn').addEventListener("click", () => {
  const container = document.getElementById('meals-container');
  container.innerHTML = '';

  if (!lastMeals.length) return;

  lastMeals.forEach(meal => {
    const mealDiv = document.createElement('div');
    mealDiv.className = 'meal';
    mealDiv.innerHTML = `
      <img src="${meal.strMealThumb}" alt="${meal.strMeal}" />
      <div>
        <h3>${meal.strMeal}</h3>  
        <p><strong>Area:</strong> ${meal.strArea}</p>
      </div>
    `;
    mealDiv.addEventListener("click", () => {
      fetchRecipe(meal.idMeal);
    });
    container.appendChild(mealDiv);
  });

  document.getElementById('back-btn').style.display = "none";
});
