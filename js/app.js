
var topCity = prompt("Pakistan Ka Top City Number 1")
if (topCity.toLowerCase() === "karachi"){
    console.log("Correct");
};
if ( topCity != "karachi" ){
    console.log("Wrong answer")
}

var topCity = prompt("Pakistan Ka Top City Number 1")
if (topCity.toLowerCase() === "karachi"){
    console.log("Correct");
}

else {
    console.log("Wrong answer")
}



var Safety = prompt("Driving Karte hue Safety Bike and CarnCar Safety , Seatbelt , Speed limits \nBike Safety Helmet");

if ( Safety.toLowerCase() === "seatbelt" ) {
    console.log("Always wear your sealtbelt before driving")    
}

else if (Safety.toLowerCase() === "speed limit") {
    console.log("Obey all posted speed limit")
}

else if ( Safety.toLowerCase() === "helmet" ) {
    console.log("The rider and passenger must always weara properly fitted helmet")
}

else{
    console.log("Error: Invalid Rule. Please enter Bike and Car Safety")
}

var value_1 = prompt("Enter your Frist number");
var value_2 = prompt("Enter your second number");

if ( value_1 > value_2) {
  console.log("The large first number " + value_1);
}

else if ( value_1 < value_2) {
  console.log("The large secnod number " + value_2);
}

var institute1 = "smit";
var institute2 = 'saylani mass it training';
var askinstitute1 = prompt("Enter your institute Smit ya Saylani Mass IT Training💻✅:");


if (askinstitute1.toLowerCase() == institute1 || askinstitute1.toLowerCase() == institute2 ) {
    alert(askinstitute1 + " Mass IT Training ✅");
}

else {
    alert("any another institute . . . . . . ❌")
};



var placeName = prompt("Enter your place name");
var age = +prompt("Enter are age");

if ( placeName != "" && age != "" ) {
    console.log("you are eiligble")
}

else {
    console.log("not are eiligble")
}