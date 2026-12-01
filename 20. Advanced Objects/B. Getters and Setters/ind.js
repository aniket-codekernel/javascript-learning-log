// //A. The problem they solve
// //With a normal property, anyone can put anything in it, and you can't react.
// const person = { age: 20 };
// person.age = -500;       // allowed, but this makes no sense
// person.age = "banana";   // also allowed

// //B. What is a getter?
// //A getter is a function that runs automatically when you read a property.
// const person = {
//   firstName: "Aniket",
//   lastName: "Sharma",

//   get fullName() {                         // "get" keyword + name
//     return `${this.firstName} ${this.lastName}`;
//   }
// };

// console.log(person.fullName);   // "Aniket Sharma"
// // NOTE: no parentheses! It looks like a property but runs a function.
// /*
// Key points:

// You write get before the function name.
// It takes no parameters.
// It must return something.
// You call it like a property: person.fullName, not person.fullName().
// It runs again on every read, so the value is always fresh.
// */

// person.firstName = "Rahul";
// console.log(person.fullName);   // "Rahul Sharma" (updated automatically)

// //C. What is a setter?
// //A setter is a function that runs automatically when you assign to a property.
// const person = {
//   firstName: "Aniket",
//   lastName: "Sharma",

//   set fullName(value) {                    // "set" keyword + name
//     const parts = value.split(" ");        // "Rahul Verma" -> ["Rahul", "Verma"]
//     this.firstName = parts[0];
//     this.lastName = parts[1];
//   }
// };

// person.fullName = "Rahul Verma";   // looks like assignment, but runs the function
// console.log(person.firstName);     // "Rahul"
// console.log(person.lastName);    // "Verma"


// //D. Using both together (the most common pattern)
// const person = {
//   _age: 20,                       // the real storage

//   get age() {
//     return this._age;             // reading: just give the value back
//   },

//   set age(value) {
//     if (typeof value !== "number" || value < 0) {
//       console.log("Invalid age!");
//       return;                     // reject bad value
//     }
//     this._age = value;            // accept good value
//   }
// };

// person.age = 25;       // setter runs, accepted
// console.log(person.age); // 25   (getter runs)

// person.age = -5;       // "Invalid age!"
// person.age = "abc";    // "Invalid age!"
// console.log(person.age); // still 25


const person = {
  set age(value) {
    this.age = value;   // ❌ calls the setter again → which calls it again → forever
  }
};
person.age = 10;  

/*
person.age = 10 runs the setter.
Inside, this.age = value is an assignment to age, so it runs the setter again.
That does the same thing again, and it loops until the program crashes.
*/