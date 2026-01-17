// Recipe database
const recipes = {
    beginner: {
        name: "Beginner Friendly",
        coffee: 17,
        steps: [
            {
                water: 45,
                time: 45,
                instruction: "Bloom: Pour {water}g of water and wait {time} seconds",
                cumulativeWater: 45
            },
            {
                water: 105,
                time: null,
                instruction: "First pour: Pour from {prevWater}g to {cumulativeWater}g",
                cumulativeWater: 150
            },
            {
                water: 100,
                time: null,
                instruction: "Second pour: Pour from {prevWater}g to {cumulativeWater}g",
                cumulativeWater: 250
            },
            {
                water: 0,
                time: null,
                instruction: "Total brew time should be around 2:30 - 3:00 minutes",
                cumulativeWater: 250
            }
        ]
    },
    "james-hoffmann": {
        name: "James Hoffmann Method",
        coffee: 30,
        steps: [
            {
                water: 60,
                time: 45,
                instruction: "Bloom: Pour {water}g of water (2x coffee), swirl gently, wait {time} seconds",
                cumulativeWater: 60
            },
            {
                water: 240,
                time: 30,
                instruction: "Main pour: Pour from {prevWater}g to {cumulativeWater}g in {time} seconds",
                cumulativeWater: 300
            },
            {
                water: 200,
                time: 30,
                instruction: "Final pour: Pour from {prevWater}g to {cumulativeWater}g in {time} seconds",
                cumulativeWater: 500
            },
            {
                water: 0,
                time: null,
                instruction: "Swirl the brewer gently. Target drawdown time: 3:30 - 4:00 total",
                cumulativeWater: 500
            }
        ]
    },
    "tetsu-kasuya": {
        name: "Tetsu Kasuya 4:6 Method",
        coffee: 20,
        steps: [
            {
                water: 60,
                time: 45,
                instruction: "First pour (40%): Pour {water}g, wait {time} seconds",
                cumulativeWater: 60
            },
            {
                water: 60,
                time: 45,
                instruction: "Second pour (40%): Pour from {prevWater}g to {cumulativeWater}g, wait {time} seconds",
                cumulativeWater: 120
            },
            {
                water: 60,
                time: 45,
                instruction: "Third pour (60%): Pour from {prevWater}g to {cumulativeWater}g, wait {time} seconds",
                cumulativeWater: 180
            },
            {
                water: 60,
                time: 45,
                instruction: "Fourth pour (60%): Pour from {prevWater}g to {cumulativeWater}g, wait {time} seconds",
                cumulativeWater: 240
            },
            {
                water: 60,
                time: null,
                instruction: "Fifth pour (60%): Pour from {prevWater}g to {cumulativeWater}g",
                cumulativeWater: 300
            },
            {
                water: 0,
                time: null,
                instruction: "Total brew time should be around 3:30 minutes",
                cumulativeWater: 300
            }
        ]
    },
    "scott-rao": {
        name: "Scott Rao Method",
        coffee: 22,
        steps: [
            {
                water: 66,
                time: 45,
                instruction: "Bloom: Pour {water}g (3x coffee), stir gently 3 times, wait {time} seconds",
                cumulativeWater: 66
            },
            {
                water: 154,
                time: 30,
                instruction: "Main pour: Pour from {prevWater}g to {cumulativeWater}g in {time} seconds with gentle circular motion",
                cumulativeWater: 220
            },
            {
                water: 110,
                time: 30,
                instruction: "Final pour: Pour from {prevWater}g to {cumulativeWater}g in {time} seconds",
                cumulativeWater: 330
            },
            {
                water: 0,
                time: null,
                instruction: "One gentle stir. Target total brew time: 3:00 - 3:30 minutes",
                cumulativeWater: 330
            }
        ]
    }
};

// DOM elements
const recipeSelect = document.getElementById('recipe-select');
const coffeeAmountInput = document.getElementById('coffee-amount');
const calculateBtn = document.getElementById('calculate-btn');
const recipeDisplay = document.getElementById('recipe-display');
const originalRecipeSection = document.getElementById('original-recipe');

// Calculate and display recipe
function calculateRecipe() {
    const selectedRecipeKey = recipeSelect.value;
    const coffeeAmount = parseFloat(coffeeAmountInput.value);

    if (!coffeeAmount || coffeeAmount < 10 || coffeeAmount > 50) {
        alert('Please enter a valid coffee amount between 10g and 50g');
        return;
    }

    const recipe = recipes[selectedRecipeKey];
    const scaleFactor = coffeeAmount / recipe.coffee;

    // Display recipe name and info
    document.getElementById('recipe-name').textContent = recipe.name;
    document.getElementById('scaled-coffee').textContent = coffeeAmount.toFixed(1);

    const totalWater = recipe.steps[recipe.steps.length - 1].cumulativeWater * scaleFactor;
    document.getElementById('total-water').textContent = totalWater.toFixed(0);

    const ratio = totalWater / coffeeAmount;
    document.getElementById('ratio').textContent = `1:${ratio.toFixed(1)}`;

    // Display original recipe info
    document.getElementById('original-coffee').textContent = recipe.coffee;
    document.getElementById('original-water').textContent = recipe.steps[recipe.steps.length - 1].cumulativeWater;

    // Generate scaled steps
    const stepsContainer = document.getElementById('steps-container');
    stepsContainer.innerHTML = '';

    recipe.steps.forEach((step, index) => {
        const scaledWater = Math.round(step.water * scaleFactor);
        const scaledCumulativeWater = Math.round(step.cumulativeWater * scaleFactor);
        const prevCumulativeWater = index > 0 ? Math.round(recipe.steps[index - 1].cumulativeWater * scaleFactor) : 0;

        let instruction = step.instruction
            .replace('{water}', scaledWater)
            .replace('{cumulativeWater}', scaledCumulativeWater)
            .replace('{prevWater}', prevCumulativeWater)
            .replace('{time}', step.time);

        const stepDiv = document.createElement('div');
        stepDiv.className = 'step';
        stepDiv.innerHTML = `
            <div class="step-number">Step ${index + 1}</div>
            <div class="step-instruction">${instruction}</div>
        `;
        stepsContainer.appendChild(stepDiv);
    });

    // Generate original steps
    const originalStepsContainer = document.getElementById('original-steps');
    originalStepsContainer.innerHTML = '';

    recipe.steps.forEach((step, index) => {
        const prevCumulativeWater = index > 0 ? recipe.steps[index - 1].cumulativeWater : 0;

        let instruction = step.instruction
            .replace('{water}', step.water)
            .replace('{cumulativeWater}', step.cumulativeWater)
            .replace('{prevWater}', prevCumulativeWater)
            .replace('{time}', step.time);

        const stepDiv = document.createElement('div');
        stepDiv.className = 'step';
        stepDiv.innerHTML = `
            <div class="step-number">Step ${index + 1}</div>
            <div class="step-instruction">${instruction}</div>
        `;
        originalStepsContainer.appendChild(stepDiv);
    });

    // Show the recipe displays
    recipeDisplay.style.display = 'block';
    originalRecipeSection.style.display = 'block';

    // Scroll to recipe
    recipeDisplay.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Event listeners
calculateBtn.addEventListener('click', calculateRecipe);

// Allow Enter key to calculate
coffeeAmountInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        calculateRecipe();
    }
});

// Set default coffee amount to match selected recipe
recipeSelect.addEventListener('change', () => {
    const selectedRecipeKey = recipeSelect.value;
    const recipe = recipes[selectedRecipeKey];
    coffeeAmountInput.placeholder = `e.g., ${recipe.coffee}`;
});
