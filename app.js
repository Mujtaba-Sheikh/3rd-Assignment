console.log("Javascript Connected!");

// CHAPTER 08

// QNO 01
var num1 = parseInt(prompt("Enter first integer:"));
var num2 = parseInt(prompt("Enter second integer:"));
if(num1 > num2){
    console.log("The larger number is " + num1);
}else if(num2 > num1){
    console.log("The larger number is " + num2);
}else{
    console.log("Both number are equa🚥");
}

// QNO 02
var number = prompt("Enter a number");
if(number > 0){
    console.log("This number is Postive:👍");
}else if(number < 0 ){
    console.log("This number is negative:👎");
}else{
    console.log("This number is 0:🚩");
    
}

// QNO 03
var char = prompt("Enter a Character: ").toLowerCase();
if(char === "a" || char === "e" || char === "i" || char === "o" || char === "u"){
    console.log("It is a vowel✅");
}else{
    console.log("Not a vowel❌");

}

// QNO 04
var correctPassword = "mujtaba";
var enterPassword = prompt("Enter a password");
if(!enterPassword){
    console.log("Please enter your password");
}else if(enterPassword === correctPassword){
    console.log("Correct! The password you entered matches the original password");
    
}else{
    console.log("Incorrect password");
}

// QNO 05
var gretting;
var hours = 13;
if(hours < 18){
    console.log("Good Day");
}else{
    console.log("Good Evening");
}

// QNO 06
var time = parseInt(prompt("Enter time in 24-hour format"));
if(time >= 0 && time < 12){
    console.log("Good Mornming🌄");
}else if(time >= 12 && time < 17){
    console.log("Good Afternoon🌞");
}else if(time >= 17 && time < 21){
    console.log("Good Evening🛣");
}else if(time >= 21 && time <= 23){
    console.log("Good Night🌃");
}else{
    console.log("Invalid time format🏴‍☠️");
}


// CHAPTER 09

// QNO 01
var students = ["Ali", "Hammad", "Usman"];
var numbers = [1, 5, 7, 4, 8, 4];
var boolean = [true, false, true, false];
var mixedArrray = ["Hammad", 9, true, undefined];
var qualificationInpakistan = ["SSC", "HSC", "BCS","BS", "BCOM", "MS", "M. Phil.", "PhD"];
document.write("<h1>Qualifications:</h1" + "<br><br><br>");
document.write(qualificationInpakistan[0] + "<br>");
document.write(qualificationInpakistan[1] + "<br>");
document.write(qualificationInpakistan[2] + "<br>");
document.write(qualificationInpakistan[3] + "<br>");
document.write(qualificationInpakistan[4] + "<br>");
document.write(qualificationInpakistan[5] + "<br>");
document.write(qualificationInpakistan[6] + "<br>");
document.write(qualificationInpakistan[7] + "<br>");

// QNO 02
var studentsName = ["Micheal", "John", "Tony"];
var studentsScore = [320, 230, 450];
var totalMarks = 500;
var percentage1 = (studentsScore[0] / totalMarks)*100
var percentage2 = (studentsScore[1] / totalMarks)*100
var percentage3 = (studentsScore[2] / totalMarks)*100

console.log("Score of " + studentsName[0] + " " + "is " + studentsScore[0] + " " + "Percentage " + percentage1 + "%");
console.log("Score of " + studentsName[1] + " " + "is " + studentsScore[1] + " " + "Percentage " + percentage2 + "%");
console.log("Score of " + studentsName[2] + " " + "is " + studentsScore[2] + " " + "Percentage " + percentage3 + "%");

// QNO 03
var colors = ["Red", "Green", "Blue"];

document.write("<b>Initial Colors:</b> " + colors + "<br><br>");

var colorAtBeginning = prompt("Enter a color to add at the beginning:");
colors.unshift(colorAtBeginning);
document.write("<b>After adding at beginning:</b> " + colors + "<br><br>");

var colorAtEnd = prompt("Enter a color to add at the end:");
colors.push(colorAtEnd);
document.write("<b>After adding at end:</b> " + colors + "<br><br>");

colors.unshift("Yellow", "Orange");
document.write("<b>After adding 2 colors at beginning:</b> " + colors + "<br><br>");

colors.shift();
document.write("<b>After deleting first color:</b> " + colors + "<br><br>");

colors.pop();
document.write("<b>After deleting last color:</b> " + colors + "<br><br>");

var indexToAdd = +prompt("Enter index number to add a color:");
var colorToAdd = prompt("Enter color name to add:");
colors.splice(indexToAdd, 0, colorToAdd);
document.write("<b>After adding color at index " + indexToAdd + ":</b> " + colors + "<br><br>");

var indexToDelete = +prompt("Enter index number to delete color(s):");
var numToDelete = +prompt("Enter number of colors to delete:");
colors.splice(indexToDelete, numToDelete);
document.write("<b>After deleting " + numToDelete + " color(s) from index " + indexToDelete + ":</b> " + colors + "<br>");

// QNO 04 
var scores = [320, 230, 480, 120];
document.write("Scores of Students : " + scores + "<br>");
scores.sort();
document.write("Ordered Scores of Students : " + scores + "<br>");

// QNO 05
var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var selectedCities = [cities[2], cities[3]];
document.write("Cities list: " + cities + "<br>");
document.write("Selected cities list: " + selectedCities + "<br>");

// QNO 06
var arr = ["This", "is", "my", "cat"];
var singleString = arr.join(" ");

document.write("Array: " + arr + "<br>");
document.write("String: " + singleString);

// QNO 07
// Create empty array
var fifoArray = [];
fifoArray.push("Keyboard");
fifoArray.push("Mouse");
fifoArray.push("Printer");
fifoArray.push("Monitor");
document.write("Devices: " + fifoArray + "<br><br>");
document.write("Out: " + fifoArray.shift() + "<br>");
document.write("Out: " + fifoArray.shift() + "<br>");
document.write("Out: " + fifoArray.shift() + "<br>");
document.write("Out: " + fifoArray.shift() + "<br>");

// QNO 08
var lifoArray = [];
lifoArray.push("Keyboard");
lifoArray.push("Mouse");
lifoArray.push("Printer");
lifoArray.push("Monitor");
document.write("Devices: " + lifoArray + "<br><br>");
document.write("Out: " + lifoArray.pop() + "<br>");
document.write("Out: " + lifoArray.pop() + "<br>");
document.write("Out: " + lifoArray.pop() + "<br>");
document.write("Out: " + lifoArray.pop() + "<br>");

// QNO 09
var phone = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
document.write("<select>");

document.write("<option>" + phone[0] + "</option>");
document.write("<option>" + phone[1] + "</option>");
document.write("<option>" + phone[2] + "</option>");
document.write("<option>" + phone[3] + "</option>");
document.write("<option>" + phone[4] + "</option>");
document.write("<option>" + phone[5] + "</option>");

document.write("</select>");













