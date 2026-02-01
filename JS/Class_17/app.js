// alert("welcome")

// function
// function greet(a, b){
//     return a + b
// }
// console.log(greet(2, 5))


// function greet(){
//     console.log("Hello, Meer Ali..");
// }
// greet()


// function greet(name){
//     console.log("Welcome, ", name);
// }
// greet("Ali")


// function greet(name, age){
//     console.log(name, " is "+ age + " years old. " );
// }
// greet("Ali", 19)
// // error
// greet(19, "Ali")


function greet(...args){
    let name = args[0]; // First argument
    let age = args[1];  // Second argument
    let course = args[2];  // Second argument
    let center = args[3];  // Second argument
    document.write(name + " is " + age, " years old " + name, " is studying " + course + " in "+ center);
}
greet("Ali", 22, "Modern Web Application", "SIMT")

// document.write(greetss)