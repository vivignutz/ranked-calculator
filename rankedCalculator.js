// Function with 2 parameters: wins and losses

/*
function calculateRank(wins, losses) {
    // TODO: Calculate balance
    
    // TODO: Determine level
    
    // TODO: Return message
}

// Test the function
let result = calculateRank(75, 20);
console.log(result);
*/


function calculateRank(wins, losses) {
    // 1. Calculate balance between wins and losses (substraction)
    let balance = wins - losses;

    // 2. Calculate level based on balance (empty string to store level)
    let level = "";

    if (wins < 10) {
        level = "Iron";
    } else if (wins >= 11 && wins < 20) {
        level = "Bronze";
    } else if (wins >= 21 && wins < 50) {
        level = "Silver";
    } else if (wins >= 51 && wins < 80) {
        level = "Gold";
    } else if (wins >= 81 && wins < 90) {
        level = "Diamond";
    } else if (wins >= 91 && wins < 100) {
        level = "Legendary";
    } else {
        level = "Immortal";
    }

        return `The Hero has a balance of ${balance} and is at level ${level}`;
}

// Test the function
let result = calculateRank(75, 20);
console.log(result);

let result2 = calculateRank(95, 10);
console.log(result2);

let result3 = calculateRank(5, 2);
console.log(result3);