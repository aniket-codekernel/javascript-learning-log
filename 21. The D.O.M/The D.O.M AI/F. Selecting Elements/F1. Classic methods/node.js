// //F1. Classic Methods
// //A. What is it?

// //Before you can change anything on a page, JavaScript has to find the element first. The "classic methods" are the older, original ways of finding elements in the DOM.
// //The 4 Method of Classic DOM Methods

// // Method                     | Searches by    | Returns
// // ---------------------------|----------------|--------------------------------
// // getElementById()           | id             | One element (or null)
// // getElementsByClassName()   | class          | Many (HTMLCollection)
// // getElementsByTagName()     | tag name       | Many (HTMLCollection)
// // getElementsByName()        | name attribute | Many (NodeList)

// //getElementById
// const a = document.getElementById("title") // no # symbol here
// console.log(a)  // It will give a <h1 id="title">Hello</h1>
// console.log(typeof a) //object Its a special type of array but its not a array that why it will give us object
// /*
//  * It finds one element, because id should be unique.
//  * It returns null if nothing matches.
//  * It is the fastest method.
//  * Write "title", not "#title".
// */

// //getElementsByClassName
// const b = document.getElementsByClassName("note")
// console.log(b) //It will give array HTMLCollection(2) [p.note, p.note] because its an elements and its class it will select all of the notes class
// console.log(typeof b)  //Array
// console.log(b.length) //2
// console.log(b[0]) //<p class="note">One</p>
// console.log(b[1]) //<p class="note">Two</p>

// /*
//  * It returns an HTMLCollection. This looks like an array, but it is not one.
//  * Write "note", not ".note".
//  * Use an index like notes[0] to reach one item.
// */

// //getElementsByName
// const c = document.getElementsByName("gender"); //both inputs
// console.log(c) //NodeList(2) [input, input]
// console.log(typeof c) //object
// /*
//  * It searches by the name attribute, which is mostly used in forms.
//  * It is called on document only, not on other elements.
// */

// //Two important things to know
// //Collections are LIVE
// const d = document.getElementsByClassName("note")
// console.log(d.length) //2

// const div = document.createElement("div");
// div.className = "note";
// document.body.append(div);

// console.log(d.length) //3

const e = document.querySelectorAll("note")
console.log(e.length) //0

const div1 = document.createElement("div")
div1.className = "note"
document.body.append(div1)
console.log(div1.length) //undefined

//An HTMLCollection updates itself when the page changes
/*
 * They are not real arrays
 * notes.forEach(...)           // ERROR: HTMLCollection has no forEach
 * [...notes].forEach(...)      // works after converting to an array
*/

//Classic vs Modern DOM Methods

// Feature          | Classic                         | Modern
// -----------------|---------------------------------|----------------------------------
// Methods          | getElementById(),               | querySelector(),
//                  | getElementsBy...                | querySelectorAll()
// Selector style   | Plain name ("note")             | CSS style (".note", "#title")
// Collection       | Live                            | Static (snapshot)

//Today most people use the modern methods, but you still need to know the classic ones for interviews and older code
//Just keep it do not do anything







