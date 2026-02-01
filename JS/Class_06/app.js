console.log("Hello");

var age = 20;
if (age > 18){
    console.log("You are adult!");
} else if (age < 18) {
    console.log("You are underage!");
} else{
    console.log("You are Minor!");
}



// Array..
var numbers = [1, 2, 3, 4, 5, 6, 7, 8]
console.log("Orginial Array: ". numbers);
numbers.push(9, 10)
console.log("Adding element at the end: ", numbers);

numbers.pop(2)
console.log("removing element from the end: ", numbers);

numbers.unshift(0)
console.log("Adding element in the beginning", numbers);

numbers.shift()
console.log("Removing element from the beginning", numbers);

console.log("*****************************************");
var items = ["Apple", "Orange", "Mango"]
console.log("Original Array: ", items);

var copyItems = items.slice()
console.log("Copy of items array", copyItems);
