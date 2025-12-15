var mealsMenu=[
    { 
        title:"Chicken Tikka Masala",
        image:"images/Chicken Tikka Masala.jpg",
        description:"Rich and creamy indian curry with tender chicken pieces",
        difficulty:"intermediate",
        type:"asian",
        rate:"4.7",
        reviews:"(389 reviews)",
        prepTime:"20 min",
        cookTime:"30 min",
        servings:"4 people",
        nutrition:{
            calories:"450 kcal",
            protein:"38g",
            carbo:"24g",
            fat:"22g",
            fiber:"4g",
            sodium:"760mg"},
        ingredients:{
             one:"600g chicken breast, cubed",
             two:"1 cup plain yogurt",
             three:"2 tablespoons tikka masala paste",
             four:"400ml coconut cream",
             five:"1 onion, diced",
             six:"4 cloves garlic, minced",
             seven:"2 tablespoons ginger, grated",
             eight:"400g canned tomatoes",
             nine:"Fresh cilantro for garnish"},
        instructions:{
            one:"Marinate chicken in half the yogurt and 1 tablespoon tikka paste for at least 30 minutes.",
            two:"Heat oil in a large pan, cook marinated chicken until browned. Remove and set aside.",
            three:"In the same pan, sauté onion until soft. Add garlic and ginger, cook for 1 minute.",
            four:"Add remaining tikka paste and canned tomatoes. Simmer for 10 minutes.",
            five:"Stir in coconut cream and remaining yogurt. Add chicken back to the pan",
            six:"Simmer for 15 minutes until sauce thickens. Garnish with cilantro and serve with rice."},
        chefTips:{
            one:"Use chicken thighs for juicier meat",
            two:"Make homemade teriyaki sauce for better flavor control",
            three:"Add edamame for extra protein",
            four:"Meal prep by cooking rice and chicken ahead"},
        },
         { 
        title:"Honey Garlic Salmon",
        image:"images/salmon.webp",
        description:"Pan-seared salmon with a sweet and savory glaze",
        difficulty:"Easy",
        type:"Seafood",
        rate:"4.9",
        reviews:"(187 reviews)",
        prepTime:"10 min",
        cookTime:"15 min",
        servings:"2 people",
        nutrition:{
            calories:"380 kcal",
            protein:"35g",
            carbo:"28g",
            fat:"14g",
            fiber:"0g",
            sodium:"720mg"},
        ingredients:{
             one:"2 salmon fillets (6oz each)",
             two:"3 tablespoons honey",
             three:"2 tablespoons soy sauce",
             four:"4 cloves garlic, minced",
             five:"1 tablespoon olive oil",
             six:"1 teaspoon fresh ginger, grated",
             seven:"Sesame seeds for garnish",
             eight:"Green onions, sliced"},
        instructions:{
            one:"Pat salmon fillets dry with paper towels. Season with salt and pepper.",
            two:"In a small bowl, whisk together honey, soy sauce, minced garlic, and grated ginger.",
            three:"Heat olive oil in a large skillet over medium-high heat.",
            four:"Place salmon fillets skin-side up in the pan. Cook for 4-5 minutes until golden.",
            five:"Flip salmon and pour honey garlic sauce over the top. Cook for another 4-5 minutes.",
            six:"Garnish with sesame seeds and sliced green onions. Serve with steamed vegetables or rice."},
        chefTips:{
            one:"Don't overcook salmon - it should be slightly pink in the center",
            two:"Use wild-caught salmon for best flavor and nutrition",
            three:"Let the sauce caramelize slightly for deeper flavor",
            four:"Pair with steamed broccoli or asparagus for a complete meal"},
        },
         { 
        title:"Shrimp Scampi",
        image:"images/shrimp-Scampi.webp",
        description:"Garlicky shrimp in white wine butter sauce",
        difficulty:"easy",
        type:"seafood",
        rate:"4.8",
        reviews:"356 reviews",
        prepTime:"10 min",
        cookTime:"15 min",
        servings:"2 people",
        nutrition:{
            calories:"520 calories",
            protein:"36g",
            carbo:"54g",
            fat:"18g",
            fiber:"3g",
            sodium:"620mg"},
        ingredients:{
             one:"400g large shrimp, peeled",
             two:"300g linguine pasta",
             three:"6 cloves garlic, minced",
             four:"1/2 cup white wine",
             five:"4 tablespoons butter",
             six:"2 tablespoons olive oil",
             seven:"Fresh parsley, chopped",
             eight:"Lemon juice and zest",
             nine:"Red pepper flakes"},
        instructions:{
            one:"Cook linguine according to package directions. Reserve 1 cup pasta water.",
            two:"Heat olive oil and 2 tablespoons butter in a large pan. Add garlic and red pepper flakes, cook for 1 minute.",
            three:"Add shrimp, cook until pink on both sides, about 3-4 minutes. Remove and set aside.",
            four:"Add white wine to pan, simmer for 2 minutes. Add remaining butter and lemon juice.",
            five:"Return shrimp to pan, add cooked pasta and toss. Add pasta water if needed.",
            six:"Garnish with parsley, lemon zest, and serve immediately."},
        chefTips:{
            one:"Don't overcook shrimp - they cook very quickly",
            two:"Use good quality white wine for best flavor",
            three:"Toss pasta in sauce for maximum flavor absorption",
            four:"Add extra lemon for bright, fresh taste"},
        }
   ]
   function chooseRandomMeal(){
   var cartona=``
   var randomIndex = Math.floor(Math.random() * mealsMenu.length);

for (var i = randomIndex; i <= randomIndex; i++) {

  
    cartona+=` <div class="box-width d-flex">
                <div class="left-side position-relative">
                    <div class="review bg-white rounded-pill p-2  px-3 position-absolute">
                        <i class="fa-solid fa-star" style="color: #ffc800;"></i><span class="fw-bold">${mealsMenu[i].rate}</span><span class="text-secondary">${mealsMenu[i].reviews}</span>
                    </div>
                    <div class="details bg-white rounded-4 px-5 py-4 position-absolute d-flex flex-row justify-content-between align-content-center">
                     <div class="fix d-flex flex-column justify-content-center align-items-center mx-3">
                        <i class="fa-solid fa-clock" style="color: #f07400;"></i>
                        <span class="text-secondary">Prep Time</span>
                        <span class="fw-bold">${mealsMenu[i].prepTime}</span>
                     </div>
                     <div class="fix d-flex flex-column justify-content-center align-items-center mx-3">
                          <i class="fa-solid fa-fire-burner" style="color: #fb0404;"></i>
                        <span class="text-secondary">Cook Time</span>
                        <span class="fw-bold">${mealsMenu[i].cookTime}</span>
                     </div>
                     <div class="fix d-flex flex-column justify-content-center align-items-center mx-3">
                     <i class="fa-solid fa-users" style="color: #0050db;"></i>
                        <span class="text-secondary">Servings</span>
                        <span class="fw-bold">${mealsMenu[i].servings}</span>
                     </div>
                    </div>
                    <div class="im-s overflow-hidden">
                        <img src="${mealsMenu[i].image}" class="rounded-4">
                    </div>
                </div>
                <div class="right-side p-5 position-relative">
                 <span class="position-absolute inter rounded-pill fw-medium px-2">${mealsMenu[i].difficulty}</span><span class="fw-medium px-2 rounded-pill position-absolute asian">${mealsMenu[i].type}</span>
                    <div class="d-flex align-content-center justify-content-between">
                        <div>
                            <h1 class="fw-bold">${mealsMenu[i].title}</h1>
                            <span class="text-secondary"> ${mealsMenu[i].description}</span>
                        </div>
                        <div class="d-flex align-items-center ">
                            <i class=" fa-solid fa-bookmark orange m-1"></i>
                            <i class="fa-solid fa-share-nodes orange"></i>
                        </div>
                    </div>
                    <div class="red-box p-2 rounded-4 d-flex align-items-center m-3 px-1">
                        <i class="fa-solid fa-triangle-exclamation m-2 fs-4" style="color: #f21c1c;"></i>
                        <div>
                            <p class="fw-medium brown fs-6">Extended Preparation Time</p>
                            <span class="text-danger">This recipe requires more than 45 minutes to prepare. Plan
                                accordingly!</span>
                        </div>
                    </div>
                    <ul class="nav nav-underline p-3 justify-content-center" id="myTab" role="tablist">
                        <li class="nav-item mx-2" role="presentation">
                            <button class="nav-link active " id="ingredients-tab" data-bs-toggle="tab"
                                data-bs-target="#ingredients-tab-pane" type="button" role="tab"
                                aria-controls="ingredients-tab-pane" aria-selected="true"><i
                                    class="fa-solid fa-list-check"></i>Ingredients</button>
                        </li>
                        <li class="nav-item mx-2" role="presentation">
                            <button class="nav-link" id="instructions-tab" data-bs-toggle="tab"
                                data-bs-target="#instructions-tab-pane" type="button" role="tab"
                                aria-controls="instructions-tab-pane" aria-selected="false"><i
                                    class="fa-solid fa-book-open"></i>Instructions</button>
                        </li>
                        <li class="nav-item mx-2" role="presentation">
                            <button class="nav-link" id="nutrition-tab" data-bs-toggle="tab"
                                data-bs-target="#nutrition-tab-pane" type="button" role="tab"
                                aria-controls="nutrition-tab-pane" aria-selected="false"><i
                                    class="fa-solid fa-chart-pie"></i>Nutrition</button>
                        </li>
                        <li class="nav-item mx-2" role="presentation">
                            <button class="nav-link" id="chef-tab" data-bs-toggle="tab" data-bs-target="#chef-tab-pane"
                                type="button" role="tab" aria-controls="chef-tab-pane" aria-selected="false"><i
                                    class="fa-solid fa-lightbulb"></i>Chef's Tips</button>
                        </li>
                    </ul>
                    <div class="tab-content" id="myTabContent">
                        <div class="tab-pane fade show active" id="ingredients-tab-pane" role="tabpanel"
                            aria-labelledby="ingredients-tab" tabindex="0">
                            <div class="ingred p-3 d-flex flex-column justify-content-between">
                                <div> <span class="circle-no mx-2 text-white fw-bold">1</span><span>${mealsMenu[i].ingredients.one}</span></div><br>
                                <div> <span class="circle-no mx-2 text-white fw-bold">2</span><span>${mealsMenu[i].ingredients.two}</span></div><br>
                                <div> <span class="circle-no mx-2 text-white fw-bold">3</span><span>${mealsMenu[i].ingredients.three}</span></div><br>
                                <div><span class="circle-no mx-2 text-white fw-bold">4</span><span>${mealsMenu[i].ingredients.four}</span></div><br>
                                <div> <span class="circle-no mx-2 text-white fw-bold">5</span><span>${mealsMenu[i].ingredients.five}</span></div><br>
                                <div><span class="circle-no mx-2 text-white fw-bold">6</span><span>${mealsMenu[i].ingredients.six}</span></div><br>
                                <div><span class="circle-no mx-2 text-white fw-bold">7</span><span>${mealsMenu[i].ingredients.seven}</span></div><br>
                                <div><span class="circle-no mx-2 text-white fw-bold">8</span><span>${mealsMenu[i].ingredients.eight}</span></div><br>
                                <div> <span class="circle-no mx-2 text-white fw-bold">9</span><span>${mealsMenu[i].ingredients.nine}</span></div>
                            </div>
                        </div>
                        <div class="tab-pane fade" id="instructions-tab-pane" role="tabpanel"
                            aria-labelledby="instructions-tab" tabindex="1">
                            <div class="inst d-flex flex-column justify p-3">
                                <p> <span class="orange-square text-white fw-bold mx-2">1</span>${mealsMenu[i].instructions.one} </p>
                                <p> <span class="orange-square text-white fw-bold mx-2">2</span>${mealsMenu[i].instructions.two} </p>
                                <p> <span class="orange-square text-white fw-bold mx-2">3</span>${mealsMenu[i].instructions.three} </p>
                                <p> <span class="orange-square text-white fw-bold mx-2">4</span>${mealsMenu[i].instructions.four} </p>
                                <p> <span class="orange-square text-white fw-bold mx-2">5</span>${mealsMenu[i].instructions.five}</p>
                                <p> <span class="orange-square text-white fw-bold mx-2">6</span>${mealsMenu[i].instructions.six}</p>
                            </div>


                        </div>
                        <div class="tab-pane fade" id="nutrition-tab-pane" role="tabpanel"
                            aria-labelledby="nutrition-tab" tabindex="2">

                            <div class="row row-cols-1 row-cols-sm-2 g-4">
                                <div class="col">
                                    <div class="d-flex nutr p-3 justify-content-between align-items-center">
                                        <div class="d-flex align-items-center">
                                            <i
                                                class="fa-solid fa-fire fire-icon d-flex justify-content-center align-items-center me-2"></i>
                                            <span>Calories</span>
                                        </div>
                                        <div>
                                            <h4 class="fw-bold">${mealsMenu[i].nutrition.calories}</h4>
                                        </div>
                                    </div>
                                </div>
                                <div class="col">
                                    <div class="d-flex nutr p-3 justify-content-between align-items-center">
                                        <div class="d-flex align-items-center">
                                            <i
                                                class="fa-solid fa-dumbbell d-flex justify-content-center align-items-center me-2 dumb-icon"></i>
                                            <span>Protein</span>
                                        </div>
                                        <div>
                                            <h4 class="fw-bold">${mealsMenu[i].nutrition.protein}</h4>
                                        </div>
                                    </div>
                                </div>
                                <div class="col">
                                    <div class="d-flex nutr p-3 justify-content-between align-items-center">
                                        <div class="d-flex align-items-center">
                                            <i
                                                class="fa-solid fa-wheat-awn wheat-icon d-flex justify-content-center align-items-center me-2"></i>
                                            <span>Carbohydrates</span>
                                        </div>
                                        <div>
                                            <h4 class="fw-bold">${mealsMenu[i].nutrition.carbo}</h4>
                                        </div>
                                    </div>
                                </div>
                                <div class="col">
                                    <div class="d-flex nutr p-3 justify-content-between align-items-center">
                                        <div class="d-flex align-items-center">
                                            <i
                                                class="fa-solid fa-droplet drop-icon d-flex justify-content-center align-items-center me-2"></i>
                                            <span>Fat</span>
                                        </div>
                                        <div>
                                            <h4 class="fw-bold">${mealsMenu[i].nutrition.fat}</h4>
                                        </div>
                                    </div>
                                </div>
                                <div class="col">
                                    <div class="d-flex nutr p-3 justify-content-between align-items-center">
                                        <div class="d-flex align-items-center">
                                            <i
                                                class="fa-solid fa-leaf leaf-icon d-flex justify-content-center align-items-center me-2"></i>
                                            <span>Fiber</span>
                                        </div>
                                        <div>
                                            <h4 class="fw-bold">${mealsMenu[i].nutrition.fiber}</h4>
                                        </div>
                                    </div>
                                </div>
                                <div class="col">
                                    <div class="d-flex nutr p-3 justify-content-between align-items-center">
                                        <div class="d-flex align-items-center">
                                            <i
                                                class="fa-solid fa-cube cube-icon d-flex justify-content-center align-items-center me-2"></i>
                                            <span>Sodium</span>
                                        </div>
                                        <div>
                                            <h4 class="fw-bold">${mealsMenu[i].nutrition.sodium}</h4>
                                        </div>
                                    </div>
                                </div>

                            </div>





                        </div>
                        <div class="tab-pane fade" id="chef-tab-pane" role="tabpanel" aria-labelledby="chef-tab"
                            tabindex="3">
                            <div class="orange-box p-2 rounded-4 d-flex align-items-center m-3 px-1">
                                <i class="fa-solid fa-check m-2 check"></i>
                                <div>
                                    <span class="text-dark-subtle">${mealsMenu[i].chefTips.one}</span>
                                </div>
                            </div>
                            <div class="orange-box p-2 rounded-4 d-flex align-items-center m-3 px-1">
                                <i class="fa-solid fa-check m-2 check"></i>
                                <div>
                                    <span class="text-dark-subtle">${mealsMenu[i].chefTips.two}</span>
                                </div>
                            </div>
                            <div class="orange-box p-2 rounded-4 d-flex align-items-center m-3 px-1">
                                <i class="fa-solid fa-check m-2 check"></i>
                                <div>
                                    <span class="text-dark-subtle">${mealsMenu[i].chefTips.three}</span>
                                </div>
                            </div>
                            <div class="orange-box p-2 rounded-4 d-flex align-items-center m-3 px-1">
                                <i class="fa-solid fa-check m-2 check"></i>
                                <div>
                                    <span class="text-dark-subtle">${mealsMenu[i].chefTips.four}</span>
                                </div>
                            </div>


                          

                        </div>
                    </div>
                    <hr>
                   <button class="try fw-medium px-3 py-2 my-1"onclick="chooseRandomMeal()" ><i class="fa-solid fa-repeat"></i>Try another
                        recipe</button>
                </div>
            </div>`
   }
   document.getElementById("rowD").innerHTML=cartona;
   
}
window.onload = chooseRandomMeal;
