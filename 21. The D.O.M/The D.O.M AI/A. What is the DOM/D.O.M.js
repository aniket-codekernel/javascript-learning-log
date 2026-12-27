// A. What is the DOM?
/*
 * The DOM is a tree-structured, in-memory representation of an HTML page. The browser builds it from your HTML.
 * It is an API, so JavaScript can read and change the page's structure, content and styles.
 * The HTML file is only text. The DOM is the live object version of it.
 * It is not part of the JavaScript language. The browser provides it. That is why Node.js has no document.
 * Changing the DOM updates the screen right away.
*/

//B. DOM vs BOM vs JavaScript
/*
DOM vs BOM vs JavaScript

1. JavaScript (ECMAScript)
What it is: The programming language itself.
Example: let, functions, loops.

2. DOM (Document Object Model)
What it is: Page content and structure.
Example: document.querySelector().

3. BOM (Browser Object Model)
What it is: Browser features outside the page.
Example: window, location, history, navigator.
*/
//window is the global object. document is a property of it (window.document).

//C. The DOM Tree
<html>
  <body>
    <h1>Hello</h1>
    <p>Text</p>
  </body>
</html>

/*
document
 └── html
      ├── head
      └── body
           ├── h1 → "Hello"
           └── p  → "Text"
*/
/*
 * Root: document. Below it is <html>.
 * Parent / child / sibling relationships work like a family tree.
 * Whitespace and line breaks between tags become text nodes too.
*/

//D. Types of Nodes
//Everything in the tree is a node.
//A. Node vs Element
//Node is the general word for anything that lives in the DOM tree. Element is one specific kind of node: an HTML tag
/*
Analogy: Vehicle vs Car.

Every car is a vehicle.
But not every vehicle is a car (bikes, buses and trucks are vehicles too).
*/

//So "Text and comments are nodes only" means they are in the tree, but they are not tags, so they are not elements.

/*
 * What is nodeType
 * Every node has a property called nodeType. It is a number that tells you what kind of node it is.
 * The numbers are fixed codes made by the DOM standard. Think of them like ID card numbers for types.
 * DOM Node Types

Number | Node Type         | Example
-------|-------------------|-----------------------------------------------
1     | Element           | <div>, <p>
2     | Attribute         | class="box"
3     | Text              | The text inside a tag
8     | Comment           | <!-- note -->
9     | Document          | document
11    | DocumentFragment  | A container made by createDocumentFragment()
The two you will use most are 1 (Element) and 3 (Text).
*/







