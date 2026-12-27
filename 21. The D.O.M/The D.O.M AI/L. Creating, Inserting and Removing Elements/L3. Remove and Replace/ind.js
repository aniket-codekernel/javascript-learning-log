//L3. Remove and Replace
//A. What is it?
/*
 * Removing means taking an element out of the page (out of the DOM tree).
 * Replacing means taking an element out and putting a different one in the same spot.

 * Analogy: continuing the LEGO example, L1 was taking a brick from the box, and L2 was sticking it on the building. L3 is pulling a brick off the building, or swapping it for a different brick.
*/

//B. The example we will use
/*
<ul id="list">
  <li id="a">A</li>
  <li id="b">B</li>
  <li id="c">C</li>
</ul>
*/
const list = document.querySelector("#list");
const a = document.querySelector("#a");
const b = document.querySelector("#b");
const c = document.querySelector("#c");

//C. The methods
// DOM Removal and Replacement Methods

// Method                    | What it does                              | Called on
// --------------------------|-------------------------------------------|--------------------------
// remove()                  | Removes the element itself                | The element to remove
// removeChild(child)        | Removes a given child (older method)       | The parent
// replaceWith(new)          | Replaces the element with something else   | The element to replace
// replaceChild(new, old)    | Replaces a child (older method)             | The parent
// replaceChildren(...)     | Replaces all children at once              | The parent

//D. remove(): the modern way to delete
b.remove();
/*
<ul id="list">
  <li id="a">A</li>
  <li id="c">C</li>
</ul>
*/
/*
 * You call it on the element you want to delete. You don't need the parent.
 * It returns nothing.
 * If the element is already removed, nothing happens and there is no error.
*/

//E. removeChild(): the older way
list.removeChild(b);
/*
 * You call it on the parent, and you pass the child.
 * It returns the removed node.
 * It throws an error if b is not a child of list.
*/
b.parentElement.removeChild(b);   // the old trick when you don't have the parent

// remove() vs removeChild()

// Feature          | remove()           | removeChild()
// -----------------|--------------------|-----------------
// Called on        | The element itself | The parent
// Needs the parent | No                 | Yes
// Returns          | Nothing (undefined)| The removed node
// Style            | Modern             | Older

//F. What happens to a removed element?
// It is removed from the page, but the object still exists in memory as long as a variable points to it.
b.remove();

console.log(b);                 // <li id="b">B</li>  (still in your variable!)
console.log(b.parentElement);   // null (it has no parent now)
console.log(document.querySelector("#b"));   // null (not in the page anymore)

list.append(b);                 // put it back whenever you want

/*
 * If nothing refers to it anymore, the browser cleans it up (garbage collection), and its event listeners go with it.
 * This is useful: you can remove an element, change it, and re-insert it later.
*/

//G. replaceWith(): swap an element
const x = document.createElement("li");
x.textContent = "X";

b.replaceWith(x);
/*
<ul id="list">
  <li id="a">A</li>
  <li>X</li>          ← replaced B
  <li id="c">C</li>
</ul>
*/

/*
 * It is called on the element you want to replace.
 * Like append, it accepts several nodes and strings.
*/
b.replaceWith(x, y, "plain text");   // B is replaced by all three
/*
 * It is called on the parent.
 * Order matters: the new one comes first, then the old one.
 * It returns the old node.
*/
// replaceWith() vs replaceChild()

// Feature          | replaceWith()    | replaceChild()
// -----------------|------------------|----------------
// Called on        | The old element  | The parent
// Arguments        | (new)             | (new, old)
// Several nodes    | Yes               | No
// Style            | Modern            | Older

