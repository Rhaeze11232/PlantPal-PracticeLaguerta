console.log("PlantPal is growing!");

const plants = ["Monstera", "Snake Plant", "Pothos"];

plants.forEach((plant, index) => {
    console.log(`${index + 1}. ${plant}`);
});

// AI-suggested code
const readings = [
    { name: "Monstera", moisture: 22 },
    { name: "Snake Plant", moisture: 15 },
    { name: "Pothos", moisture: 64 },
];

// Changed > to < because plants with moisture below 30 need water.
function needsWater(list) {
    return list.filter((p) => p.moisture < 30);
}

console.log(
    "Water these:",
    needsWater(readings).map((p) => p.name)
);