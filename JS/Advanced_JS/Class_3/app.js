
var navBtn = document.querySelector(".navBtn")
var mainBtn = document.querySelector("#mainBtn")

mainBtn.addEventListener("click", function(){
    // if(navBar === "block"){
    //     navBar.style.display = ""
    // }

    navBtn.classList.toggle("hidden")
});




// // First class Function


// // as an  variable

// const greet = function(){
//     console.log("Hello, Welcome here...");
// }

// greet()



// // function in array
// var arr = [
//     function(){
//         console.log("Hello");
//     },
//     function(){
//         console.log("Hello1");
//     }
// ]

// arr[0]()


// // function as property of object 
// var obj = {
//     sayHi: function(){
//         console.log("Good Bye!");
//     }
// }

// obj.sayHi()

// // function as an argument 
// function Call(fn){
//     fn()
// }

// Call(function(){
//     console.log("Class");
// })



// function new1(fnc){
//    return fnc()
// }

// var result = new1(function(){
//     return "As retun function"
// })

// console.log(result);





// // higher orderfunction

// function applyOperation(num, operation){
//     return operation(num)
// }



// function double(x){
//     return x * 2
// }



// function square(x){
//     return x * x
// }


// console.log(applyOperation(5, double));
// console.log(applyOperation(5, square));



// function greet(language){
//     return function(name){
//         if(language === "en") return "Hello" + name
//     }
// }


