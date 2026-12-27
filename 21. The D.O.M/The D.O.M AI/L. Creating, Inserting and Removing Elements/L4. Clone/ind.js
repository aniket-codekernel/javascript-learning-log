//L4. Clone
//A. What is it?
// Cloning means making an exact copy of an existing element using cloneNode(). It is like photocopying a page.

//B. The two types
//const copy1 = el.cloneNode(false);  // shallow: only the element itself (no children)
//const copy2 = el.cloneNode(true);   // deep: the element + all its children and text

const card = document.querySelector("#card");

card.cloneNode(false);  // <div id="card"></div>  (empty)
card.cloneNode(true);   // <div id="card"><h2>Title</h2><p>Text</p></div>  (full copy)
//Use true most of the time.

//C. The clone is not in the page yet
//Like createElement, you must insert it:
const copy = card.cloneNode(true);
document.body.append(copy);   // now it appears

//This solves the problem from L2, where inserting the same node twice only moved it. With a clone, you get two separate copies.

//D. Three things to remember
//1. Duplicate ids: the clone copies the id too, and ids should be unique, so change it.
copy.id = "card2";
//2. Listeners are not copied: event listeners added with addEventListener are not cloned, so add them again. (Inline onclick="..." attributes are copied.)
//3. Copies are independent: changing the clone doesn't change the original.