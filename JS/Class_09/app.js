// console.log("JS is connected?");

// var str = "I am good!"
// console.log("length of str: ", str.length);

// var str = "I am good!"
// var count = "";
// for (var i =0; i < str.length; i++){
//     count++
// }
// console.log(count);


// // slice 
// var str = "I am good!";
// var method =str.slice(0,10)
// console.log(method);


// manually
// var str = "I am good!";
// var result = "";

// for (var i = 0; i < str.length; i++ ){
//     result += str[i]
// }
// console.log(result);





// indexof 
// var str = "I am good!";
// var method = str.indexOf("good")
// console.log(method);

// manually
// var str = "I am good!";
// var find = "good"
// var index = -1

// for (var i = 0; i <= str.length - find.length; i++){
//     var match = true
//     for (var j = 0; j < find.length; j++){
//         if (str[i + j] !== find[i]){
//             match =false
//             break
//         }

//     }
//     if(match){
//         index = i;
//         break
//     }
// }

// console.log("find: ", index);


// charat 
// var str = "I am good!";
// var chartat = str.charAt(6)
// console.log(chartat);


// manually 
// var word = "Menu"
// var index = 3
// var char = "";
// for (var i = 0; i < word.length; i++){
//     if (i === index){
//         char = word[i]
//         break
//     }
// }

// console.log(char);



// menaully 

var userinput = prompt("Choose your descison");
var run = Math.floor(Math.random()*2);
if (run == 1 && userinput == "head") {
    alert("You Win")
 }else{
    alert("You loose")
 }


// replace 
