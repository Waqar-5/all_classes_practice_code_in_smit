alert("JS is connected!")

objects 
var obj = {
    name: "Ali",
    age: 23,
    class: 12,  
}
// alert(obj.age)
// console.log(obj);
// console.log(obj.name);
var objects1 = obj.name
var objects2 = obj.age
var objects3 = obj.class
console.log("I am " + objects1 + ", my age is " + objects2
 + " and I have recently qualified " + objects3 + "th Class.");

obj.name = "Waqar Ali"
console.log(obj.name);


obj.age = 19;
console.log(obj.age);


var objects1 = obj.name
var objects2 = obj.age
var objects3 = obj.class
console.log("My name is " + objects1 + ", my age is " + objects2
 + " years old and I have recently qualified " + objects3 + "th Class.");





While loop and do while loop
var i = 10;
while(i <= 20){
    console.log(i);
    i++

}

var i = 10
do{
    console.log(i);
    i++
} while(i < 10){
    console.log(i);
}