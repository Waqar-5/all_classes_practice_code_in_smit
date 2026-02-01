function outer() {
    let count = 0;  // Variable in outer function
  
    // Inner function (closure)
    return function inner() {
      count++;  // It can access 'count' from the outer function
      console.log(count);
    }
  }
  
  const closureExample = outer();  // 'outer' is called, returns 'inner'
  closureExample();  // Output: 1
  closureExample();  // Output: 2
  closureExample();  // Output: 3
  outer()
  


  const person = {
    name: "John",
    age: 30,
    greet: function() {
      console.log("Hello, " + this.name);
    }
  };
  
  person.greet();  // Output: Hello, John
  

  class Person {
    constructor(name, age) {
      this.name = name;  // Properties
      this.age = age;
    }
    
    greet() {  // Method
      console.log("Hello, " + this.name);
    }
  }
  
  const person1 = new Person("Alice", 25);
  const person2 = new Person("Bob", 30);
  
  person1.greet();  // Output: Hello, Alice
  person2.greet();  // Output: Hello, Bob
  