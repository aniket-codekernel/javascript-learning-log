//G2. Node Properties (Include Text and Comments)
/*
A. What is it?
 * This is the same idea as G1 (moving through the tree by parent, child and sibling), but with one big difference:
 * G1 (Element-only): gives you tags only.
 * G2 (Node properties): gives you every node, including tags, text and comments.

 * Analogy: G1 counts only the people in a room. G2 counts everything in the room: people, chairs, tables and empty space.
*/

//B. The example we will use
const list = document.querySelector("#list");
const b = document.querySelector("#b");

//The line breaks and spaces between the tags are real text nodes. The full tree is:
/*
ul#list
 ├── text  "\n  "      ← whitespace
 ├── li    "A"
 ├── text  "\n  "      ← whitespace
 ├── li#b  "B"
 ├── text  "\n  "      ← whitespace
 ├── li    "C"
 └── text  "\n"        ← whitespace
*/

//C. The 6 properties
//Each G2 property has a G1 partner. The only difference is that G2 does not skip text and comments.
// Node Properties vs Element-only Properties

// Node Property       | Element-only Version    | Goes to
// --------------------|-------------------------|----------------------------------
// parentNode          | parentElement           | One level up
// childNodes          | children                | All children
// firstChild          | firstElementChild       | The first child
// lastChild           | lastElementChild        | The last child
// nextSibling         | nextElementSibling      | The next one at the same level
// previousSibling     | previousElementSibling  | The previous one at the same level

//D. childNodes (all children)
console.log(list.childNodes.length);   // 7
console.log(list.children.length);     // 3
/*
 * childNodes returns 7: 3 <li> elements and 4 whitespace text nodes.
 * children returns 3: only the <li> elements.
 * It is a NodeList, and it is live. It updates when the page changes.
 * forEach works on it.
*/
list.childNodes.forEach(node => {
  console.log(node.nodeType);   // 3, 1, 3, 1, 3, 1, 3
});

//E. firstChild and lastChild
console.log(list.firstChild);              // text node "\n  "  (NOT the <li>!)
console.log(list.firstChild.nodeType);     // 3
console.log(list.firstElementChild);       // <li>A</li>
/*
firstChild is often a whitespace text node, which is usually not what you want.
This is the most common beginner mistake.
If you write the HTML with no spaces between tags (<ul><li>A</li><li>B</li></ul>), then firstChild is the <li>.
*/

//F. nextSibling and previousSibling
console.log(b.nextSibling);                // text node "\n  "
console.log(b.nextSibling.nextSibling);    // <li>C</li>
console.log(b.previousSibling);            // text node "\n  "
/*
 * The next sibling of <li>B</li> is the whitespace text node, not <li>C</li>.
 * You have to jump twice to reach <li>C</li>.
 * With nextElementSibling you reach <li>C</li> in one step.
*/

//G. parentNode vs parentElement
//For most elements they give the same result:
console.log(b.parentNode);      // <ul id="list">
console.log(b.parentElement);   // <ul id="list">

//They differ only at the very top:
const html = document.documentElement;
console.log(html.parentNode);      // document  (a node, but not an element)
console.log(html.parentElement);   // null

//H. Useful extras for nodes
console.log(list.firstChild.nodeName);    // "#text"
console.log(list.firstChild.nodeValue);   // "\n  "

//K. G1 vs G2
// G1 (Element-only) vs G2 (Node)

// Feature              | G1 (Element-only) | G2 (Node)
// ---------------------|-------------------|----------------------
// Includes tags        | Yes               | Yes
// Includes text        | No                | Yes
// Includes comments    | No                | Yes
// list children count  | 3                 | 7
// First child          | <li>A</li>        | Whitespace text node
// Use for              | Everyday DOM work | Text and comment work




















