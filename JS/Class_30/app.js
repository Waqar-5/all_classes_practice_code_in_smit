// alert("JS is connected!")

// var fullURL = window.location.href;
// console.log(fullURL);

// console.log(location.hash);
// console.log(location.host);
// console.log(location.hostname);
// console.log(location.pathname);
// console.log(location.origin);
// console.log(location.port);
// console.log(location.protocol);
// // console.log(location.reload(false));
// // console.log(location.reload(true));s
// // console.log(location.replace("https://www.youtube.com/"));
// // console.log(location.assign("https://www.youtube.com/"));
// // console.log(location.window("https://www.youtube.com/"));

// window.open("https://www.netacad.com/")
// window.close("https://www.netacad.com/")



// function checkFormSelection(){
//     if(document.getElementById("states").selectedIndex === 0){
//         alert("Please select a state")
//         return false
//     }
//     return true
// }


document.getElementById("stateForm").addEventListener("submit", function(event) {
    // Get the selected state
    const selectedState = document.getElementById("states").selectedIndex;

    // If no state is selected (index 0 is the default "SELECTED A STATE")
    if (selectedState === 0) {
        alert("Please select a state");
        
        // Prevent the form from submitting
        event.preventDefault();  
    }
    // If everything is fine, the form will submit naturally (no need to do anything)
    else {
        // If everything is fine, display a success message
        alert("Form submitted successfully!");
    }

    

});
