// alert("JS is Connected!")

// function
// function greet(){
//     console.log("Hello how are you dude!");
//     // document.write("Hello how are you dude!");
// }

// greet()




// function greet(name){
//     console.log("Hello, ", name);
// }

// greet("Ali")






// Assigtnmner 
// get two number sum
// return it
// find square using function and retrun its value
// even and odd checking and retrun it
//  area of rectuage and retrun its cvalue
// greet one user and retrun its result


// Q#1
// var a = +prompt("Enter num1: ")
// var b = +prompt("Enter num2: ")
// function sumTwoNum(a, b){
//     return a +  b
// }

// var result = sumTwoNum(a, b)
// console.log(result);


// Q#2
// var num1 = +prompt("Enter num: ")
// function squareNum(a){
//     return a * a
// }
// var result =squareNum(num1)
// console.log(result);



// Q#3
// var nums = +prompt("Enter a number to knoe even or odd number is: ")
// function checkOddEven(num1){
//     if(num1 % 2 === 0){
//         console.log("The number ", num1 + " is even" );
//     } else{
//         console.log("The number ", num1 + " is odd" );
        
//     }
//     return num1

// }

// // var result = checkOddEven(nums)
// // console.log(result);
// console.log(checkOddEven(nums));




// // Q#4
// var width = +prompt("Enter a width ")
// var length = +prompt("Enter a height ")
// function areaRect(w, h){
//     return w * h
// }

// console.log(areaRect(width, length));



// Q#5
// var userGreet = prompt("Enter a word to greet someone: ")
// function greet(name){
//     return "Hello, " + name
// }
// var myGreet = greet(userGreet)
// console.log(myGreet);





// Switch case
var weekOfDay = prompt("Enter a day: ").toLowerCase()

switch(weekOfDay){
    case "fri":
        console.log("Welcome to Masjid");
        break;
    case "monday":
        console.log("Welcom to first day of week");
}