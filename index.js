/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/
document.getElementById("btn").addEventListener ("click", function() {
     const value = Number(document.getElementById("input-value").value);

const metersToFeet = (value * 3.281).toFixed(3);
const feetToMeters = (value / 3.281).toFixed(3);
const litersToGallons = (value * 0.264).toFixed(3);
const gallonsToLiters = (value / 0.264).toFixed(3);
const kilosToPounds = (value * 2.204).toFixed(3);
const poundsToKilos = (value / 2.204).toFixed(3);

document.getElementById("length-result").textContent =
    `${value} meters = ${metersToFeet} feet | ${value} feet = ${feetToMeters} meters`;
  document.getElementById("volume-result").textContent =
    `${value} liters = ${litersToGallons} gallons | ${value} gallons = ${gallonsToLiters} liters`;
  document.getElementById("mass-result").textContent =
    `${value} kilos = ${kilosToPounds} pounds | ${value} pounds = ${poundsToKilos} kilos`;
})