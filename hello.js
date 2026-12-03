
console.log("PlantPal is growing!");

// List of three plants
const plants = ["Monstera", "Snake Plant", "Pothos"];

// Display the plants with numbered lists
plants.forEach((plant, index) => {
    console.log(`${index + 1}. ${plant}`);
});

// AI-suggested plant moisture readings
const readings = [
    { name: "Monstera", moisture: 22 },
    { name: "Snake Plant", moisture: 15 },
    { name: "Pothos", moisture: 64 },

    // Three additional plants for the bigger test
    { name: "Aloe Vera", moisture: 10 },
    { name: "Peace Lily", moisture: 30 },
    { name: "ZZ Plant", moisture: 45 },
];

// Changed > to < because plants with moisture below 30 need water.
// A plant with exactly 30 moisture does not need water.
function needsWater(list) {
    return list.filter((p) => p.moisture < 30);
}

// Display plants that need watering
console.log(
    "Water these:",
    needsWater(readings).map((p) => p.name)
);
