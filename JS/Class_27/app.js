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

// function Plan(name, age, rollNumber, email){

//     this.name = name
//     this.age = age
//     this.rollNumber = rollNumber
//     this.email = email
// }

// var plan1 =new Plan("Ali", 22, 2, "Ali@gmail.com")

// console.log(plan1);






// // function Plan(name, price, space, data, pages, discount){

// //     this.name = name
// //     this.price = price
// //     this.space = space
// //     this.data = data
// //     this.pages = pages
// //     this.discount = discount
// // }



// const person = {
//     name: "Alice",
//     age: 30,
//     city: "New York"
//   };
  
//   // Access all keys
//   console.log(Object.keys(person));  // ["name", "age", "city"]
  
//   // Access all values
//   console.log(Object.values(person));  // ["Alice", 30, "New York"]
  
//   // Access both keys and values
//   console.log(Object.entries(person));  // [["name", "Alice"], ["age", 30], ["city", "New York"]]
  
// //   // Loop through keys
//   Object.keys(person).forEach(key => {
//     console.log(key);  // Logs each key
//   });
  
//   // Loop through values
//   Object.values(person).forEach(value => {
//     console.log(value);  // Logs each value
//   });
  
//   // Loop through both keys and values
//   Object.entries(person).forEach(([key, value]) => {
//     console.log(`${key}: ${value}`);  // Logs key and value
//   });
  

// constructor
function Plan(name, space, data){
    this.name = name;
    this.space = space;
    this.data = data;
}
var p1 = new Plan("khan", 222, 1000)  // objects
console.log(p1);

// constructor with method 


function Plan(name, price,space, data, discount){
    this.name = name;
    this.price = price;
    this.space = space;
    this.data = data;
    this.discount = discount;
    this.calAnnual = function(discountIfMonth){
        var bestPrice = this.price 
        var currDate = new Date()
        var thisMonth = currDate.getMonth()

        for(var i = 0; i < this.discount.length; i++){
            if(this.discount[i] === thisMonth){
                bestPrice = this.price * discountIfMonth
                break;
            }
        }

        return bestPrice * 12

    }
}

var p1  = new Plan("basic", 3.22, 100, 1000, [7,2] )
var annualPrice = p1.calAnnual(.86)
console.log(annualPrice);


// Constructor function with method
function Subscription(planName, basePrice, durationInMonths, discountMonths) {
    this.planName = planName;
    this.basePrice = basePrice;
    this.durationInMonths = durationInMonths;
    this.discountMonths = discountMonths;

    // Method to calculate the discounted monthly price
    this.calculateDiscountedPrice = function(discountPercent) {
        var currentMonth = new Date().getMonth();  // Get the current month (0-11)
        var finalPrice = this.basePrice;

        // Check if the current month is in the discountMonths array
        if (this.discountMonths.includes(currentMonth)) {
            finalPrice = this.basePrice * (1 - discountPercent);  // Apply the discount
        }

        return finalPrice;
    };

    // Method to calculate the total price over the subscription duration
    this.calculateTotalPrice = function(discountPercent) {
        var discountedPrice = this.calculateDiscountedPrice(discountPercent);
        return discountedPrice * this.durationInMonths;
    };

    // Method to display subscription details
    this.displayDetails = function() {
        var currentMonth = new Date().getMonth();
        var discountedPrice = this.calculateDiscountedPrice(0.20);  // 20% discount
        console.log(`Plan: ${this.planName}`);
        console.log(`Base Price: $${this.basePrice}`);
        console.log(`Duration: ${this.durationInMonths} months`);
        console.log(`Discounted Price for this month: $${discountedPrice.toFixed(2)}`);
        console.log(`Total Price for ${this.durationInMonths} months: $${this.calculateTotalPrice(0.20).toFixed(2)}`);
        console.log(`Discount applicable this month: ${this.discountMonths.includes(currentMonth) ? 'Yes' : 'No'}`);
    };
}

// Creating an object for a 'Premium' subscription plan
var premiumPlan = new Subscription("Premium Plan", 50, 12, [5, 9]);  // Discount in June (5) and September (8)

// Display subscription details for the 'Premium Plan'
premiumPlan.displayDetails();
