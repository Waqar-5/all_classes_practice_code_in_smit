// // function add(...sum){
// //     return sum.flat().reduce((acc, num) => acc + num, 0)
// // }
// // const result = add([1, 2, 3,])
// // console.log(result);


// function add(arr){
//     return arr.reduce((acc, num) => acc + num, 0)
// }
// const result = add([1,2 ,3 ])
// console.log(result);

// function fetchData() {
//     return new Promise((resolve, reject) => {
//       const data = { name: "John", age: 30 };
//       const success = true;
//     //   const success = false;
  
//       setTimeout(() => {
//         if (success) {
//           resolve(data);  // Operation successful
//         } else {
//           reject("Error: Data not found");
//         }
//       }, 1000);
//     });
//   }


  
//   fetchData()
//     .then((data) => {
//       console.log("Data fetched:", data);
//     })
//     .catch((error) => {
//       console.error("Error:", error);
//     });
  

//     async function fetchUser() {
//         try {
//           let data = await fetchData();  // Waits for promise to resolve
//           console.log("User data:", data);
//         } catch (error) {
//           console.error("Failed to fetch data:", error);
//         }
//       }
      
//       fetchUser();
      

//       async function fetchMultipleData() {
//         const promise1 = new Promise((resolve) => setTimeout(() => resolve("Data1"), 1000));
//         const promise2 = new Promise((resolve) => setTimeout(() => resolve("Data2"), 2000));
//         const promise3 = new Promise((resolve) => setTimeout(() => resolve("Data3"), 1500));
      
//         try {
//           const results = await Promise.all([promise1, promise2, promise3]);
//           console.log(results);  // ['Data1', 'Data2', 'Data3']
//         } catch (error) {
//           console.error("An error occurred:", error);
//         }
//       }
      
//       fetchMultipleData();
      







<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>JavaScript Fun Projects</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 20px;
    }
    section {
      margin-bottom: 30px;
    }
    button {
      padding: 10px 20px;
      font-size: 16px;
      cursor: pointer;
    }
    #todo-list ul {
      list-style-type: none;
      padding: 0;
    }
    #todo-list li {
      margin: 5px 0;
      padding: 5px;
      background-color: #f4f4f4;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .remove {
      cursor: pointer;
      color: red;
    }
  </style>
</head>
<body>

  <!-- Rock, Paper, Scissors -->
  <section>
    <h2>Rock, Paper, Scissors Game</h2>
    <button onclick="playGame('rock')">Rock</button>
    <button onclick="playGame('paper')">Paper</button>
    <button onclick="playGame('scissors')">Scissors</button>
    <p id="rps-result"></p>
  </section>

  <!-- Memory Game -->
  <section>
    <h2>Memory Game</h2>
    <div id="memory-game">
      <button onclick="shuffleCards()">Start Game</button>
      <div id="memory-board"></div>
    </div>
    <p id="memory-result"></p>
  </section>

  <!-- To-Do List -->
  <section id="todo-list">
    <h2>To-Do List</h2>
    <input type="text" id="taskInput" placeholder="Enter a task" />
    <button id="addTaskButton">Add Task</button>
    <ul id="taskList"></ul>
  </section>

  <script>
    // Rock, Paper, Scissors Game
    const choices = ["rock", "paper", "scissors"];
    
    function playGame(playerChoice) {
      const computerChoice = choices[Math.floor(Math.random() * choices.length)];
      const result = document.getElementById("rps-result");
      
      let message = `Player: ${playerChoice}, Computer: ${computerChoice}. `;
      
      if (playerChoice === computerChoice) {
        message += "It's a tie!";
      } else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "scissors" && computerChoice === "paper") ||
        (playerChoice === "paper" && computerChoice === "rock")
      ) {
        message += "Player wins!";
      } else {
        message += "Computer wins!";
      }
      
      result.textContent = message;
    }

    // Memory Game
    const cards = ["A", "B", "C", "D", "A", "B", "C", "D"];
    let flippedCards = [];
    let matchedPairs = 0;

    function shuffleCards() {
      const shuffled = cards.sort(() => Math.random() - 0.5);
      const board = document.getElementById('memory-board');
      board.innerHTML = '';  // Clear previous board
      shuffled.forEach((card, index) => {
        const cardElement = document.createElement('button');
        cardElement.textContent = '?';
        cardElement.setAttribute('data-index', index);
        cardElement.setAttribute('data-card', card);
        cardElement.addEventListener('click', flipCard);
        board.appendChild(cardElement);
      });
    }

    function flipCard() {
      const cardIndex = this.getAttribute('data-index');
      const cardValue = this.getAttribute('data-card');
      
      if (flippedCards.length < 2 && !this.textContent) {
        this.textContent = cardValue;
        flippedCards.push({ cardIndex, cardValue, element: this });
      }

      if (flippedCards.length === 2) {
        setTimeout(checkMatch, 1000);
      }
    }

    function checkMatch() {
      const [first, second] = flippedCards;
      const result = document.getElementById('memory-result');
      
      if (first.cardValue === second.cardValue) {
        matchedPairs++;
        result.textContent = `Matched pairs: ${matchedPairs}`;
      } else {
        first.element.textContent = '?';
        second.element.textContent = '?';
        result.textContent = 'No match, try again!';
      }
      flippedCards = [];
    }

    // To-Do List
    document.getElementById('addTaskButton').addEventListener('click', function() {
      const taskInput = document.getElementById('taskInput');
      const taskText = taskInput.value.trim();
      
      if (taskText !== '') {
        const li = document.createElement('li');
        li.textContent = taskText;
        
        const removeButton = document.createElement('span');
        removeButton.textContent = 'Remove';
        removeButton.className = 'remove';
        removeButton.addEventListener('click', function() {
          li.remove();
        });
        
        li.appendChild(removeButton);
        document.getElementById('taskList').appendChild(li);
        taskInput.value = '';  // Clear input field
      }
    });
  </script>

</body>
</html>
