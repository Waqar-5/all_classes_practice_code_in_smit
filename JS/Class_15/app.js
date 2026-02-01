// alert("JS is connected!")

// var num = +prompt("Enter a number: ")
// if(num % 2 === 0){
//     alert("The number " + num + " is even")
// } else if (num % 2 !== 0){
//     alert("The number " + num + " is odd")
// } else {
//     alert("The number " + num + " is zero.")
// }


// for (var i = 0; i < 10; i++){
//     // document.write(i + 1 + "<br>")
//     document.write(i  + "<br>")
// }


// console.log("all about date object!")
// var d = new Date();
// console.log("current date and time ==> ", d)
// console.log("current date and time in string ==> ", d.toString())
// console.log("current date and time ==> ", d.toISOString())
// console.log("current date and time ==> ", d.toLocaleString())

// var now = new Date()
// var yearUtc = now.getUTCFullYear()
// console.log("YearUTC ==> ", yearUtc);

// var year = now.getFullYear()
// console.log("Year ==> ", year);

// var month = now.getMonth();
// console.log("Month ==> ", month);


// var day = now.getDay();
// console.log("Day ==> ", day);

// var hour = now.getHours();
// console.log("Hour ==> ", hour);

// var minutes = now.getMinutes();
// console.log("Minutes ==> ", minutes);

// var seconds = now.getSeconds()
// console.log("seconds ==>", seconds);

// var milliseconds = now.getMilliseconds();
// console.log("MilliSeconds ", milliseconds);

// var date = now.getDate()
// console.log("Date ==> ", date);
// var time = now.getTime();
// console.log("Time ==> ", time);


// var today = new Date("15-sep-2006")
// var dateOfBirth = today.getDate()
// console.log(dateOfBirth);

// var today = new Date();

// var msdiff = new Date("sep 15, 2025").getTime() - new Date().getTime();
// var daysOfBirth = Math.floor(msdiff / (1000 * 60 * 60 * 24));
// console.log(daysOfBirth, "The remaaining days in my birth day..");

// var msdiff = new Date("sep 15, 2025").getTime() - new Date().getTime();
// var daysOfBirth = Math.floor(msdiff / (1000 * 60 * 60 ));
// console.log(daysOfBirth, "The remaaining  in my birth min..");

// var msdiff = new Date("sep 15, 2025").getTime() - new Date().getTime();
// var daysOfBirth = Math.floor(msdiff / (1000 * 60  ));
// console.log(daysOfBirth, "The remaaining  in my birth day..");


var now = new Date()
console.log(now);

now.setFullYear(2050)
console.log(now);

now.setMonth(8)
console.log(now);