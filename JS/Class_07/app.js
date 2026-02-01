// 1 se 20 tk even numbers.
for (var i = 1; i <= 20; i++){
    if (i % 2 == 0){
        console.log("The number is =" + i + " even");
    }
}


// total average 
var arr = [1, 2, 3,4]
var sum = 0;
for (var i = 0; i < arr.length; i++){
    sum += arr[i]
    // console.log(arr);
}
average = sum / 2;

console.log("Total sum of array No: ", sum)

console.log("Average of array No: ", average)


// q 3 
for (var i = 1; i <= 5; i++){
    var nums = "";
    for (var j = 1; j <= i; j++){
        nums += "5 ";
    }
    console.log(nums);
}
console.log("----------------------------------------");

// Q 4
for (var i =1; i <= 10; i++){
    console.log("Tble of " + i);
    for (var j = 1; j <= 10; j++){
        console.log(i + "x" + j + "=" + i * j );
    }
    console.log("-------------------------------");
}