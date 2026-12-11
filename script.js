var allMeals = [];
var shownCount = 0;

function connect() {
    var searchTerm = document.getElementById("searchBox").value;
    var message = document.getElementById("message");

    if (searchTerm == "") {
        message.innerHTML = "Please type a meal name.";
    }
    else {
        var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

        fetch(url)
        .then(res => res.json())
        .then(data => showResults(data));
    }
}

function showResults(data) {
    var displayArea = document.getElementById("displayArea");
    var message = document.getElementById("message");
    var showAllBtn = document.getElementById("showAllBtn");

    displayArea.innerHTML = "";
    showAllBtn.style.display = "none";

    if (data.meals == null) {
        message.innerHTML = "No meals found.";
        allMeals = [];
    }
    else {
        allMeals = data.meals;

        var howMany = parseInt(document.getElementById("countBox").value);
        if (!howMany || howMany < 1) {
            howMany = 5;
        }
        if (howMany > allMeals.length) {
            howMany = allMeals.length;
        }
        shownCount = howMany;

        message.innerHTML = "Showing " + shownCount + " of " + allMeals.length + " meals found.";

        for (var i = 0; i < shownCount; i++) {
            addMealCard(allMeals[i]);
        }

        if (allMeals.length > shownCount) {
            showAllBtn.style.display = "inline-block";
        }
    }
}

function addMealCard(meal) {
    var card = document.createElement("div");
    card.classList.add("col-md-4", "mb-4");
    card.innerHTML = `
        <div class="card h-100">
            <img src="${meal.strMealThumb}" class="card-img-top" alt="${meal.strMeal}">
            <div class="card-body">
                <h5 class="card-title">${meal.strMeal}</h5>
                <p class="card-text mb-1"><b>Meal ID:</b> ${meal.idMeal}</p>
                <p class="card-text mb-1"><b>Meal Title:</b> ${meal.strMeal}</p>
                <p class="card-text instructions"><b>Cooking Instructions:</b> ${meal.strInstructions}</p>
            </div>
        </div>
    `;
    document.getElementById("displayArea").appendChild(card);
}

function showAllMeals() {
    for (var i = shownCount; i < allMeals.length; i++) {
        addMealCard(allMeals[i]);
    }

    shownCount = allMeals.length;
    document.getElementById("message").innerHTML = "Showing all " + allMeals.length + " meals found.";
    document.getElementById("showAllBtn").style.display = "none";
}
