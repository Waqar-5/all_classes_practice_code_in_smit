console.log("JS is connected!");

var str = "Hello world"
console.log("str: ", str);
// console.log(str.charAt());
// console.log(str.indexOf("world"));
// console.log(str.indexOf("Hello"));
// console.log(str.indexOf("e"));
// console.log(str.replace("world", ", Waqar"));
// console.log(str.replace("world", ", Waqar"));
// var count = 0;
// for (var i = 0; i < str.length; i++){
//     // console.log(i);
//     count++
// }
// console.log(count);

// var str1 = "JavaScript is fun";
// var result = "";
// for(var i = 0; i < 17; i++){
//     result += str1[i]
// }
// console.log(result);

// var str2 = "I lave JavaScript";
// var search = "Script";
// var foundAt = -1;
// for(var i = 0; i < str2.length - search.length; i++){
//     var match = true
//     for (var j = 0; j< search.length; j++){
//         if(str2[i + j] !== search[j]){
//             match =false
//             break
//         }
//     }
//     if()
// }



var userInput = prompt("Type anything: ")
var lowercase = "abcdefghijklmnopqrstuvwxyz"
var uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
var result = "";

var isStart = true;

// for (var i = 0; i < userInput.length; i++){
//     var char = userInput[i];

//     if(isStart){
//         var found = false

//         for (var j = 0; j < lowercase.length; j++){
//             if(char === lowercase[j]){
//                 result += uppercase[j]
//                 found = true
//                 break;
//             }
            
//         }
//         if(!found){
//             result += char


//         }
//         isStart = false;
//     } else{
//         var found = false
//         for (var j = 0; j < uppercase.length; j++){
//             if (char === uppercase[j]){
//                 result += lowercase[j]
//                 found = true;
//                 break;
//             }
//         }
//         if(!found){
//             result += char;
//         }
//     }
//     if (char === " "){
//         isStart = true
//     }

// }
// console.log(result);

for (var i = 0; i < userInput.length; i++){
    var char = userInput[i]

    if(isStart){
        var found = false

        for(var j = 0; j < lowercase.length; j++){
            if(char === lowercase[j]){
                result += uppercase[j]
                found = true;
                break;
            }
        }
        if(!found){
            result += char
        }
        isStart = false
    } else{
        var found = false
        for (var j =0; j < uppercase.length; j++){
            if(char === uppercase[j]){
                result += lowercase[j]
                found = true;
                break;
            }
        }
        if(!found){
            result += char;
        }
        
    }
    if (char === " "){
        isStart = true
    }
}
console.log(result);