//for forward counting
for (let i = 1; i <= 20; i++) {
    document.write(i + "<br>");
}


//for backward counting
for (let i = 20; i >= 1; i--) {
    document.write(i + "<br>");
}

//Even Numbers
for (let i = 2; i <= 20; i += 2) {
    document.write(i + "<br>");
}

//Odd Numbers
for (let i = 1; i <= 20; i += 2) {
    document.write(i + "<br>");
}

// Forward Counting Using While Loop 1 to 15
let i = 1;

while (i <= 15) {
    console.log(i);
    i++;
}

//Reverse Counting Using While Loop
let i = 15;

while (i >= 1) {
    console.log(i);
    i--;
}

//Table Generator
let num = Number(prompt("Enter a number:"));

for (let i = 1; i <= 10; i++) {
    console.log(num + " x " + i + " = " + (num * i));
}

//Countdown Timer
for (let i = 10; i >= 1; i--) {
    console.log(i);
}
// Dynamic Counting
let number = Number(prompt("Enter a number:"));

for (let i = 1; i <= number; i++) {
    console.log(i);
}
//Range Counter
let start = Number(prompt("Enter starting number:"));
let end = Number(prompt("Enter ending number:"));

if (start <= end) {
    for (let i = start; i <= end; i++) {
        console.log(i);
    }
} else {
    console.log("Start number should be less than or equal to End number.");
}