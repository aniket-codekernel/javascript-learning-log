//G1. Element-only properties (use these most often)
/*
A. What is it?
 * Traversing means moving from one element to another using their relationships: parent, child and sibling. You start from an element you already have and walk through the tree to reach the others.
 * Element-only means these properties give you only tags like <div>, <li> and <p>. They skip text nodes (whitespace) and comments.
 * Analogy: think of a family. From one person you can reach their father (parent), their kids (children) and their brothers and sisters (siblings). These properties do the same for elements.
*/

//B. The example we will use
const a = document.querySelector("#list")
const b = document.querySelector("#b")
console.log("This is a ",a)
console.log("This is b ",b)

/*
Tree:
ul#list
 ├── li  "A"
 ├── li#b "B"
 └── li  "C"
*/

//C. The 6 properties
// DOM Navigation Properties

// Property                  | Goes to                                      | Returns
// --------------------------|---------------------------------------------|------------------------
// parentElement             | One level up                                | One element or null
// children                  | All child elements                          | HTMLCollection
// firstElementChild         | The first child                             | One element or null
// lastElementChild          | The last child                              | One element or null
// nextElementSibling        | The next element at the same level         | One element or null
// previousElementSibling    | The previous element at the same level     | One element or null


//D. parentElement (go up)
console.log("This is a parentElement",b.parentElement);   // <ul id="list">
/*
 * It returns the parent of the element.
 * For <html>, the parent is document, which is not an element, so html.parentElement is null.
 * You can chain it to go higher: b.parentElement.parentElement.
*/

//E. children (go down, all kids)
console.log(list.children);          // HTMLCollection of 3 <li>
console.log(list.children.length);   // 3
console.log(list.children[0]);       // <li>A</li>
console.log(list.children[2]);       // <li>C</li>
/*
 * It returns all child elements, one level down only. It does not include grandchildren.
 * It is an HTMLCollection, so it is live and has no forEach.
*/

//F. firstElementChild and lastElementChild
console.log(list.firstElementChild);   // <li>A</li>
console.log(list.lastElementChild);    // <li>C</li>
/*
 * They are shortcuts for children[0] and children[children.length - 1].
 * If there are no children, they return null.
*/

//G. nextElementSibling and previousElementSibling
console.log(b.nextElementSibling);       // <li>C</li>
console.log(b.previousElementSibling);   // <li>A</li>
/*
 * Siblings are elements that share the same parent.
 * At the edges, you get null:
*/
console.log(list.firstElementChild.previousElementSibling);  // null (nothing before A)
console.log(list.lastElementChild.nextElementSibling);       // null (nothing after C)

//H. Why "element-only" matters
//Look at the real HTML again. There are line breaks and spaces between the tags, and those become text nodes.
list.children.length;        // 3  → only the <li> elements
list.childNodes.length;      // 7  → includes the whitespace text nodes
//firstChild (the node version) would often give you a whitespace text node, which is usually not what you want. Using firstElementChild skips it and gives you the real <li>.

//I. Moving around: a chain example
// From B, go up, then to the last child, then back one
b.parentElement.lastElementChild.previousElementSibling;
// b → ul → li C → li B


//J. Handling null safely
//At the edges the result is null, and using null causes an error:
const next = b.nextElementSibling;
next.style.color = "red";            // fine here, but...

list.lastElementChild.nextElementSibling.style.color = "red";  // ERROR: it is null

//Safe version:
const next = list.lastElementChild.nextElementSibling;
if (next) next.style.color = "red";
// or use optional chaining:
next?.classList.add("active");

//K. A practical use: walking through all siblings
let el = list.firstElementChild;

while (el) {
  console.log(el.textContent);   // A, B, C
  el = el.nextElementSibling;    // move to the next one
}
//The loop stops when nextElementSibling becomes null.

//





