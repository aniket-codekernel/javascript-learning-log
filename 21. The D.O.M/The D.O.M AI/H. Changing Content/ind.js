//H. Changing Content
/*
A. What is it?
Once you have found an element (selecting) and can move around (traversing), the next step is to read or change what is inside it: its text or its HTML.

Analogy: think of an element as a box with a label.
 * textContent and innerText change only the words on the label.
 * innerHTML replaces the whole content of the box, including smaller boxes inside it.
 * outerHTML replaces the box itself as well.
*/

//B. The example we will use
const box = document.querySelector("#box");
console.log(box)

// C. The 4 DOM Properties

// Property      | Gets or sets                                 | Treats the value as
// --------------|---------------------------------------------|---------------------
// textContent   | All text inside                             | Plain text
// innerText     | Only the visible text                       | Plain text
// innerHTML     | The HTML inside the element                | HTML code
// outerHTML     | The HTML including the element's own tag    | HTML code
//All four can be used to read (get) and to write (set).

//D. textContent
// Reading
console.log(box.textContent) // "\n  Hello World\n  Secret\n"
/*
 * It returns all the text, including text inside child tags like <b>.
 * It also includes the hidden text ("Secret") and the whitespace.
 * It ignores the tags themselves.
*/

// Writing
box.textContent = "New text";
console.log(box) //<div id="box">New text</div>
/*
 * It replaces everything inside the box (the <b> and <span> are gone).
 * It treats the value as plain text, never as HTML.
*/

box.textContent = "<b>Bold</b>";
console.log(box) //<div id="box"><b>Bold</b></div>
/*
 * The screen shows the literal characters: <b>Bold</b>
 * No bold formatting happens.
*/
//This is why it is safe.

//E. innerText
//Reading
let boxtwo = document.querySelector("#boxtwo")
console.log(boxtwo) //it will show everything in id present in inclued tags childer hidden

console.log(boxtwo.innerText);   // Hello World //It will hide a hideen
/*
 * It returns only what the user can actually see on the screen.
 * It skips hidden elements (display: none), so "Secret" is missing.
 * It follows the CSS and layout, so line breaks look like they do on screen.
*/

//Writing
boxtwo.innerText = "New text";
console.log(boxtwo)
/*
 * It replaces the content with plain text, like textContent.
 * It converts \n into <br> tags.
*/

/*
 * Cost
 * innerText has to check the CSS and layout to know what is visible. That makes it slower than textContent.
*/

//F. textContent vs innerText
// textContent vs innerText

// Feature                            | textContent                  | innerText
// -----------------------------------|------------------------------|------------------------------------------
// Hidden text (display:none)         | Included                     | Not included
// Depends on CSS                     | No                           | Yes
// Speed                              | Faster                       | Slower
// Whitespace                         | Kept as written in HTML     | Cleaned up as displayed
// Reads <script> / <style> text      | Yes                          | No
// Best for                           | Normal use                   | When you need exactly what the user sees

//G. innerHTML
//Reading
console.log(box.innerHTML);
// "\n  Hello <b>World</b>\n  <span style=\"display:none\">Secret</span>\n"

//Writing
box.innerHTML = "<h2>Title</h2><p>Paragraph</p>";
/*
 * The browser parses the string and builds real elements from it.
 * It replaces all old content inside the box.
 * Old children are removed, and their event listeners are lost.
*/

//I. outerHTML
//<div id="box"><p>Hi</p></div>
console.log(box.outerHTML);   // '<div id="box"><p>Hi</p></div>'

//Reading
console.log(box.outerHTML);   // '<div id="box"><p>Hi</p></div>'

//Writing
box.outerHTML = "<section>New</section>";
/*
 * It replaces the element itself in the page.
 * The variable box still points to the old element, which is no longer in the page.
 * It is rarely used. replaceWith() is usually cleaner.
*/

/*
innerHTML vs outerHTML

<div id="box">  ← outerHTML starts here
   <p>Hi</p>    ← innerHTML is just this part
</div>          ← outerHTML ends here

*/











