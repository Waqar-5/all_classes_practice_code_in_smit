


var fullText = "I am here for learning JS with events, that will be interactive to user with the help of JS events!"
// var fullText = "I am here for learning JS with events."

var limit = 40;
var element = document.getElementById("p1")


if(fullText.length > limit){
    element.innerHTML = fullText.slice(0, limit) +"<a href='javascript:void(0)' onclick='showFull()'> Read more...<a/>"
} else if(fullText.length <= limit){
    element.innerHTML = fullText.slice(0, fullText.length) 
}


function showFull(){
    element.innerHTML = fullText + "<a href='javascript:void(0)' onclick='showLess()'> Read less...<a/>"
}

function showLess(){
    element.innerHTML = fullText.slice(0, limit)  + "<a href='javascript:void(0)' onclick='showFull()'>Read more...</a>";
}




function expend(){
    document.getElementById("p1").innerHTML = "I am happy wehehbr dfjlkb cvb.lsrfi fdcvuli .fh bsdfvub lf.juvik zsd."
}






function moveImage(){
    document.getElementById("image1").src = "./assets/image2.jpg"

}

function moveImage2(){
    document.getElementById().src = "./assets/image1.jpg"
}