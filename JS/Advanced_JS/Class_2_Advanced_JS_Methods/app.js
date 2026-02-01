// console.log("Advanced JS methods");

// map 
const nums = [1, 2, 3, 4,5]
const doublo = nums.map(function(n) {
   return n * 2
})
console.log(doublo);


const numObj = [
    {name: "Ali", age: 23},
    {name: "Aliza", age: 23}
]

const findKeys = numObj.map(function(u){
    return u.name 
})
console.log(findKeys);


//  filter
const nums1 = ["Ali", "Khan", "Meer", "Aliza"];

const values = nums1.filter(function(b){
    return b
})
console.log(values[2]);



// const nums2 = ["Ali", "Khan", "Meer", "Aliza"];

// const valueR = nums2.reverse(function(b){
//     return b
// })
// console.log(valueR);



// reduce

// const reduceNums = [1, 2, 3, 4]
// const reduceSum = reduceNums.reduce(function(n, i){
//     return n + i 
// }
// )
// console.log(reduceSum);



// const reduceNums = [1, 2, 3, 4]
// const reduceSum = reduceNums.reduce(function(n, i){
//     return n * i
// }
// )
// console.log(reduceSum);




// const reduceNums = [1, 2, 3, 4]
// const reduceSum = reduceNums.reduce(function(n, i){
//     return n / i
// }
// )
// console.log(reduceSum);



const reduceNums = [1, 2, 3, 4]
const reduceSum = reduceNums.reduce(function(n, i){
    return n - i
}
)
console.log(reduceSum);

// const sum = reduceNums.reduce((n, i) => n + i, 0);
// console.log(sum);


//  for each

const numbers = [1, 2, 3, 4]
let html = ""

numbers.forEach(function(item){
    html += `
    <div> ${item} </div>
    `
})

console.log(html);


// find

// const finds = ["Ali", "Khan", "Meer"]
// const findss = finds.find(function(n){
//     return n.startsWith("A")

// })

// console.log(findss);


const numberss = [1, 5, 8, 12, 4];

// Find the first number greater than 10
const foundNumber = numberss.find(num => num > 10);
console.log(foundNumber); // Output: 12