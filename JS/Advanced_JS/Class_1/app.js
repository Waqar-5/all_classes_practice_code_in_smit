var counter = document.getElementById("counter")
var increaseBtn = document.getElementById("increase")
var resetBtn = document.getElementById("reset")
var decreaseBtn = document.getElementById("decrease")


let count = 0;

function updatedColor(){
    if(count > 0){
        counter.style.color = "green"
    } else if (count < 0) {
        counter.style.color = "red";
    } else {
        counter.style.color = "black";
    }
}

increaseBtn.addEventListener("click", function(){
    counter.innerText = ++count
    // console.log("hi");
    // increaseBtn.style.backgroundColor = "yellow"
    updatedColor()
})

resetBtn.addEventListener("click", function(){
    count = 0;
    counter.innerText = count
    updatedColor()
})
 

decreaseBtn.addEventListener("click", function(){
    counter.innerText = --count
    updatedColor()
})
