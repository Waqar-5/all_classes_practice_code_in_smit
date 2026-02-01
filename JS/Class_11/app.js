// for (var i = 0; i < 5; i++){
//     if(i === 2)
//     continue;
// console.log(i);
// }


// for (var i = 0; i < 5; i++){
//     if(i === 2)
//     break
// console.log(i);
// }


// for (var i = 0; i < 5; i++){
//     // if(i === 2)
//     // break
// console.log(i);
// }




// math object 
// console.log(Math.round(2.6));
// console.log(Math.floor(2.6));
// console.log(Math.ceil(2.6));
// console.log(Math.floor(Math.random() * 10));

// console.log(Math.pow(2,3));
// console.log(Math.sqrt(64));
// console.log(Math.min(2,3));
// console.log(Math.max(2,3));
// console.log(Math.E);
// console.log(Math.PI);
// console.log(Math.LN2);


var str = "I love coding... and I like to learn much more..";
var vowels = "aeiouAEIOU";
var count =- 0;


for(var i = 0; i < str.length; i++){
    if(vowels.includes(str[i])){
        count++
    }
}
console.log("Total vowels: ", count);


var str1 = "How is coding dude..."
var constants = "aeiouAEIOU"
var count = 0;

for(var i = 0; i < str1.length; i++){
    if(constants.includes(str1[i])){
        count++
    }
}
console.log(count);



// palindrom
// var word = "madam"
// var word = "madamm"
var word = "saas"
var isPaloindrom = true

for(var i = 0; i < word.length / 2; i++){
    if(word[i] !== word[word.length -1 -i]){
        isPaloindrom = false
        break
    }
};

if(isPaloindrom){
    console.log("Palindrome hai");
} else{
    console.log("Palindrome nahi hai.");
}

var str1 = "How is coding dude...";
var constants = "aeiouAEIOU";
var count = 0;
var vowelsFound = [];  // To store the vowels found

for (var i = 0; i < str1.length; i++) {
    if (constants.includes(str1[i])) {
        count++;
        vowelsFound.push(str1[i]);  // Store the vowel
    }
}

console.log("Number of vowels:", count);
console.log("Vowels found:", vowelsFound.join(", "));



var str1 = "How is coding dude...";
var constants = "bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ"; // Consonants only
var count = 0;
var consonantsFound = [];  // To store the consonants found

for (var i = 0; i < str1.length; i++) {
    if (constants.includes(str1[i])) {
        count++;
        consonantsFound.push(str1[i]);  // Store the consonant
    }
}

console.log("Number of consonants:", count);
console.log("Consonants found:", consonantsFound.join(", "));
