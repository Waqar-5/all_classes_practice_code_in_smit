// // let seconds = 0;
// // let intervalId;
// // let isRunning = false;

// // function updateDisplay() {
// //     let displaySeconds = String(seconds % 60).padStart(2, '0');
// //     let displayMinutes = String(Math.floor(seconds / 60) % 60).padStart(2, '0');
// //     let displayHours = String(Math.floor(seconds / 3600)).padStart(2, '0');
// //     document.getElementById('stopwatch-display').textContent = `${displayHours}:${displayMinutes}:${displaySeconds}`;
// // }

// // function startStopwatch() {
// //     if (!isRunning) {
// //         isRunning = true;
// //         intervalId = setInterval(() => {
// //             seconds++;
// //             updateDisplay();
// //         }, 1000);
// //     }
// // }

// // function stopStopwatch() {
// //     isRunning = false;
// //     clearInterval(intervalId);
// // }

// // function resetStopwatch() {
// //     stopStopwatch();
// //     seconds = 0;
// //     updateDisplay();
// // }






// // alert(" I am good")
// let seconds = 0;
// let minutes = 0;
// let hours = 0;
// let intervalId;
// let isRunning = false;

// function updateDisplay() {
//     let displaySeconds = String(seconds % 60).padStart(2, '0');
//     let displayMinutes = String(Math.floor(seconds / 60) % 60).padStart(2, '0');
//     let displayHours = String(Math.floor(seconds / 3600)).padStart(2, '0');
//     document.getElementById('stopwatch-display').textContent = `${displayHours}:${displayMinutes}:${displaySeconds}`;
// }

// function startStopwatch() {
//     if (!isRunning) {
//         isRunning = true;
//         intervalId = setInterval(() => {
//             seconds++;
//             updateDisplay();
//         }, 1000);
//     }
// }

// function stopStopwatch() {
//     isRunning = false;
//     clearInterval(intervalId);
// }

// function resetStopwatch() {
//     stopStopwatch();
//     seconds = 0;
//     minutes = 0;
//     hours = 0;
//     updateDisplay();
// }


// document.getElementById('start-btn').addEventListener('click', startStopwatch);
// document.getElementById('stop-btn').addEventListener('click', stopStopwatch);
// document.getElementById('reset-btn').addEventListener('click', resetStopwatch);















// constructor with method 

function Plan(name, age, rollNumber, email){

    this.name = name
    this.age = age
    this.rollNumber = rollNumber
    this.email = email
}

var plan1 =new Plan("Ali", 22, 2, "Ali@gmail.com")

console.log(plan1);






function Plan(name, price, space, dta, pages, discount){

    this.name = name
    this.age = age
    this.rollNumber = rollNumber
    this.email = email
}
