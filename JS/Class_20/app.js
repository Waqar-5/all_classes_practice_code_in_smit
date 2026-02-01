// function Show(){
//     var id =document.getElementById("list");
//     if(id.style.display === "none"){
//         id.style.display = "block";
//     } else {
//         id.style.display = "none"
//     }
    
//     console.log(id);
// }
// function show() {
//     const listElement = document.getElementById("list");
//     if (listElement.style.display === "none") {
//       // If the list is currently hidden, show it.
//       listElement.style.display = "block";
//     } else {
//       // Otherwise, hide it.
//       listElement.style.display = "none";
//     }
//   }
  


// function toggleList() {
//     var list = document.getElementById("list");
//     var button = document.getElementById("toggleButton");

//     if (list.style.display === "none") {
//         list.style.display = "block";
//         button.textContent = "Hide";
//     } else {
//         list.style.display = "none";
//         button.textContent = "Show List";
//     }
// }


// function checkEmail(){
//     var val = document.getElementById("email").value.trim();
//     if (val === ""){
//         alert("Email is required!")
//     }
//     // console.log(val);
// }


// function checkValidation(){
//     var val = document.getElementById("email").value.trim()
//     var emailErr = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val);

//     if(val === ""){
//         alert("Email is required!")
//     } else if (!emailErr){
//         alert("Format is wrong!")
//     }

// }

// function checkValidation(){
//     var val = document.getElementById("email").value.trim()
//     var emailErr = document.getElementById("emailErr")
//     var regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val);

//     if(val === ""){
//         emailErr.textContent = "Email is required!"
//     } else if (!emailErr){
//         emailErr.textContent = "Format is wrong!"
//     }

// }



function getCity(){
    var cityname;
    var zipcode = document.getElementById("zip").value
    
    switch (zipcode) {
        case "1234":
            cityname = "Hyderbad"
            break;
        case "2345":
            cityname = "Lahore"
    }
    document.getElementById("city").value = cityname
}