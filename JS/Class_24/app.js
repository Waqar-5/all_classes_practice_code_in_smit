// var box = document.getElementById("p1")
// console.log(box.childNodes[0]);
// console.log(box.textContent)


// var child = box.nodeName
// console.log(child);

// var child = box.nodeType
// console.log(child);

// var child = box.nodeValue
// console.log(child);

// check attribute
// var hasAttr = box.hasAttribute("id")
// console.log(hasAttr);


// get attr 
// var hasAttr = box.getAttribute("id")
// var hasAttr = box.getAttribute("class")
// console.log(hasAttr);

// set Attr 
// var box = document.getElementById("p1")
// var hasAttr = box.setAttribute("id", "khan")
// console.log(hasAttr);


// var box = document.getElementById("box")

// var setAttr = box.setAttribute("class", "meer")
// console.log(setAttr);


// // get all attribute
// var box = document.getElementById("p1")
// // console.log(box.length);
// console.log(box.attributes);


// // Get the <p> element by id
// var pElement = document.getElementById("p1");

// // Access the attributes of the <p> element
// var attributes = pElement.attributes;

// // Log the attributes object to the console
// console.log(attributes);





var tasks = [];


function addTask(){

  var input = document.getElementById("task-input");

  var text = input.value.trim();

  if(text ===""){
    alert("Write Something!");
    return;
  }

  tasks.push(text);
  input.value = "";
  showTasks();

  console.log(tasks);
  
}


function editTask(i){
  var update = prompt("Edit task", tasks[i]);

  if(update !== null && update.trim() !== ""){
    tasks[i] = update.trim();
    showTasks();
  }
}

function deleteTask(i){
  tasks.splice(i,1);
  showTasks();
}


function showTasks(){

  var list = document.getElementById("task-list");
  list.innerHTML = "";

  for(var i = 0; i < tasks.length; i++){
    list.innerHTML += "<li>" + tasks[i]+ " <button onclick='editTask("+i+")'>Edit</button>" + "<button onclick='deleteTask("+i+")'>Delete</button></li>";
  }

  
}