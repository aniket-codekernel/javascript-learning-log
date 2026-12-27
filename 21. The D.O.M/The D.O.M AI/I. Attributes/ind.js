//I. Attributes
/*
A. What is it?
 * An attribute is extra information written inside an HTML tag, like id, class, href, src or disabled. JavaScript lets you read, add, change and remove them.

 * <a href="https://example.com" id="link" target="_blank">Click</a>
 * Here href, id and target are the attributes. Each one has a name and a value.

 * Analogy: if the element is a person, the attributes are the details on their ID card: name, age, address. You can read the card, edit it, or remove a detail.
*/

//B. The example we will use
const link = document.querySelector("#link");
const btn = document.querySelector("#btn");

// C. The 5 Attribute Methods

// Method                      | What it does                              | Returns
// ----------------------------|-------------------------------------------|----------------------------
// getAttribute(name)          | Reads the value                           | String or null if missing
// setAttribute(name, value)   | Adds or changes an attribute              | Nothing (undefined)
// hasAttribute(name)          | Checks if it exists                       | true / false
// removeAttribute(name)       | Deletes an attribute                      | Nothing (undefined)
// toggleAttribute(name)       | Adds if missing, removes if present       | true / false



//D. Using the methods
//1. Read
console.log(link.getAttribute("href"));    // "https://example.com"
console.log(link.getAttribute("target"));  // "_blank"
console.log(link.getAttribute("title"));   // null (it doesn't exist)

//2. Set (add or change)
link.setAttribute("href", "https://google.com");   // changes it
link.setAttribute("title", "Go to Google");        // adds a new one
/*
 * link.setAttribute("href", "https://google.com");   // changes it
 * link.setAttribute("title", "Go to Google");        // adds a new one
*/

//3. Check
console.log(link.hasAttribute("target"));   // true
console.log(link.hasAttribute("rel"));      // false

//4. Remove
link.removeAttribute("target");
console.log(link.hasAttribute("target"));   // false

//5. Toggle
btn.toggleAttribute("disabled");   // disabled is present, so it is removed
btn.toggleAttribute("disabled");   // it is missing, so it is added back

//E. Reading all attributes
console.log(link.attributes);          // NamedNodeMap (a live collection)
console.log(link.attributes.length);   // 3

for (const attr of link.attributes) {
  console.log(attr.name, "=", attr.value);
}
// href = https://example.com
// id = link
// target = _blank

//F. Direct property access (the shortcut)
console.log(link.id);       // "link"
console.log(link.href);     // "https://example.com/"
console.log(link.target);   // "_blank"

link.id = "new-id";         // changes the id attribute
link.title = "Hello";       // adds title="Hello"

// G. Attribute vs Property

// Feature                  | Attribute                         | Property
// -------------------------|-----------------------------------|------------------------------------------
// Where it lives           | In the HTML                       | On the DOM object
// What it holds            | Initial value from the HTML      | Current live value
// Type                     | Always a string                   | String, boolean, number, etc.
// Changes with user action | No                                | Yes











