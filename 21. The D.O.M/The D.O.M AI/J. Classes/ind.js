//J. Classes
/*
A. What is it?
 * An element's class is a label in its HTML (class="box big") that CSS uses to style it. With JavaScript you can add, remove, check and switch these classes, which is the cleanest way to change how an element looks or behaves.
 * Analogy: think of classes as name tags stuck on a person. A person can wear many tags at once (student, captain, present). JavaScript can stick on a new tag, peel one off, or check which tags are there.
*/

//B. The example we will use
//<div id="box" class="card big">Hello</div>
const box = document.querySelector("#box");
console.log(box)


//C. The old way: className
console.log(box.className);   // "card big" (one single string)
box.className = "small";
console.log(box.className)   //small
box.className += " active";
console.log(box.className)  //small active
/*
Problems:
 * It is one string, so you have to split and join it yourself.
 * Setting it overwrites everything, and card and big are lost.
 * It is easy to forget the space and break things ("smallactive").
*/

//D. The modern way: classList
// classList is a special object that treats the classes as a list of separate names, not one string.
const box1 = document.querySelector("#box1")
console.log(box1)
console.log(box1.classList); 
/*
DOMTokenList(2) ['card1', 'big1', value: 'card1 big1']
0: "card1" 1: "big1"length: 2value: "card1 big1"
*/
console.log(box.classList.length) //2
console.log(box.classList[0]); //[card1]

//E. The main methods
// DOM classList Methods
// Method       | What it does                         | Returns
// -------------|--------------------------------------|----------------
// add()        | Adds one or more classes            | Nothing (undefined)
// remove()     | Removes one or more classes         | Nothing (undefined)
// toggle()     | Adds if missing, removes if present | true / false
// contains()   | Checks if the class exists           | true / false
// replace()    | Swaps one class for another         | true / false

//1. add()
box.classList.add("aniket");
console.log(box.classList) //DOMTokenList(3) ['small', 'active', 'aniket', value: 'small active aniket']
console.log(box.classList[1]) //active

box.classList.add("a", "b", "c");  
console.log(box.classList) //value: "small active aniket a b c"
/*
 * If the class is already there, nothing happens. There are no duplicates.
 * Other classes stay untouched.
*/

//2. remove()
box.classList.remove("a");
console.log(box.classList) //value: "small active aniket b c"
box.classList.remove("x", "y");     
console.log(box.classList) //value: "small active aniket b c"
//If the class doesn't exist, there is no error.

//3. toggle()
box.classList.toggle("active");   // not present, so it is added → returns true
box.classList.toggle("active");   // present, so it is removed → returns false
/*
 * It is perfect for on/off buttons, like a menu open/close, dark mode and a like button.
*/
//Force option:
box.classList.toggle("active", true);    // always ADD (like add)
box.classList.toggle("active", false);   // always REMOVE (like remove)
box.classList.toggle("dark", isNight);   // add if isNight is true, else remove

//4. contains()
console.log(box.classList.contains("a"));    // true
console.log(box.classList.contains("asdvv"));   // false

//
if (box.classList.contains("active")) {
  console.log("It is active");
}

//5. replace()
box.classList.replace("big", "small");// class="card small"
/*
If the old class doesn't exist, nothing changes and it returns false.
*/

// G. className vs classList

// Feature                  | className                         | classList
// -------------------------|-----------------------------------|-----------------------------
// Type                     | One string                        | A list of class names
// Add a class              | el.className += " x" (manual)     | el.classList.add("x")
// Remove a class           | Manual string work                | el.classList.remove("x")
// Check a class            | .includes() (can be wrong)        | .contains("x")
// Overwrites everything    | Yes                               | No
// Best for                 | Replacing all classes at once     | Almost everything else



