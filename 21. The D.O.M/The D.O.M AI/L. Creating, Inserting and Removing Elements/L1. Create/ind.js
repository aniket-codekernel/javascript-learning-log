//L1. Create (Creating New Elements)
//A. What is it?
/*
 * So far we have worked with elements that already exist in the HTML. Creating means making a brand-new element from JavaScript, one that is not in your HTML file.
 * Analogy: think of building with LEGO. createElement is taking a new brick out of the box. At this point the brick is just in your hand. It is not yet placed on the building (the page). Placing it is the next step, L2 (Insert)
*/

//B. The main method: document.createElement()
const li = document.createElement("li");
console.log(li);   // <li></li>  (an empty li) not show in html
/*
 * You give it the tag name as a string, without the < > symbols.
 * It returns a new, empty element object.
 * It is not in the page yet. You can't see it on the screen.
*/

document.createElement("div");     // correct
//document.createElement("<div>");   // ERROR: don't write the angle brackets

//C. Fill the new element
//A new element is empty, so you set it up using what we already learned:
const card = document.createElement("div");

card.textContent = "Hello";                  // text (H)
card.id = "card1";                           // attribute (I)
card.setAttribute("data-role", "user");      // attribute (I)
card.classList.add("card", "active");        // classes (J)
card.style.padding = "10px";                 // inline style (K1)
console.log(card) //<div id="card1" class="card active" data-role="user" style="padding: 10px;">Hello</div>
//It will not show us in a html in console
//It still isn't visible, because it hasn't been added to the page.
//body.append(card);

//D. Create a text node: document.createTextNode()
const txt = document.createTextNode("Hi there");
console.log(txt.nodeType);   // 3  (a Text node)

p.append(txt);               // put the text inside a <p>
/*
 * It makes a text node (nodeType 3).
 * In most cases el.textContent = "..." is simpler, and it does the same job.
*/

//E. Other create methods
// DOM Node Creation Methods

// Method                       | Creates                  | nodeType
// -----------------------------|--------------------------|----------
// createElement("div")         | An element               | 1
// createTextNode("hi")         | A text node              | 3
// createComment("note")        | A comment <!--note-->    | 8
// createDocumentFragment()     | An invisible container   | 11

//createDocumentFragment()
//A fragment is a light, invisible box that holds several elements. You build everything inside it, and then insert it once, which is faster.


