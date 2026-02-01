var isStudent = true;
var attedance = 80;

if (isStudent){
    if(attedance >= 75){
        console.log("You are allowed!");
    } else {
        console.log("Not allowed");
    }
} else{
    console.log("Leave");
}


// 2
var userlogin = true
var useractive = true

if (userlogin || user){
    console.log("Welcomne");
}


var time = 10
if(time < 12) {
    console.log("Good morning");
} else if (time > 12){
    console.log("Aternoon");
} else{
    console.log("Evening");
}

var role = "admin"
var isPassword = true;
// var isPassword = false;
if((role == "admin" && isPassword) || isPassword){
    console.log("Open the dashboard");
} else{
    console.log("not open");
}