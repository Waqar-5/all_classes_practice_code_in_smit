var saveMode = localStorage.getItem("mode")

if(saveMode === "dark"){
    document.getElementById("body").classList.add("dark")
}



function toggleMode(){
    var body = document.getElementById("body")
    var h1 = document.getElementById("h1Content")
    if(body.classList.contains("dark") === true){
        body.classList.remove("dark");
        
        localStorage.setItem("mode", "light")
        // btn1.classList.add("btn1") // don't
    } else{
        body.classList.add("dark")
        h1.classList.add("h1Content")

        localStorage.setItem("mode", "dark")
    }

}





// var btn1 = document.getElementById("btn1")

// btn1.addEventListener("click", function(){
//     var body = document.getElementById("body")

//     if(body.classList.contains("dark") === true){
//         body.classList.remove("dark");
//         localStorage.setItem("mode", "light")
//     } else{
//         body.classList.add("dark")

//         localStorage.getItem("mode", "dark")
//     }
// })



