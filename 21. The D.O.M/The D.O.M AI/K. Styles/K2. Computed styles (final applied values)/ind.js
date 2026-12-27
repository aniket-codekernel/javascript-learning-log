//K2. Computed Styles (Final Applied Values)
//A. What is it?
//A computed style is the final value the browser actually uses to draw an element, after it has combined all the CSS sources:
/*
 * the browser's default styles
 * your CSS file and <style> tags
 * classes
 * inline styles
 * inheritance from the parent
*/

//In K1 we saw that el.style reads only inline styles. getComputedStyle() reads the real, final result.
//Analogy: several people give instructions about how a room should look (the owner, the designer, the guest). The computed style is a photo of the room as it finally looks after all the instructions were applied.

//B. The example we will use
/*
<style>
  #box { font-size: 30px; color: blue; }
  .big { width: 50%; }
</style>

<div id="box" class="big">Hello</div>
*/

const box = document.querySelector("#box")

//C. The problem with el.style
console.log("It will give empty because its not inline css",box.style.fontSize);   // ""  (empty, because it isn't inline)
console.log("It will give empty because its not inline css",box.style.color);      // ""
//el.style can't see CSS-file styles, but getComputedStyle can.

//D. Using getComputedStyle
const cs = getComputedStyle(box);
//console.log(cs) //It will give us loot means loot of thing about css

//const cs1 = getComputedStyle("#box");     // ERROR: this is only a string
//const cs2 = getComputedStyle(".big");     // ERROR: this is only a string
//const cs = getComputedStyle(document.querySelector("#box"));   // same result

console.log(cs.fontSize);   // "30px"
console.log(cs.color);      // "rgb(0, 0, 255)"
console.log(cs.width);      // "480px"  (50% turned into real pixels)
console.log(cs.display);    // "block"  (even though you never wrote it)
/*
 * getComputedStyle(element) returns an object holding every CSS property of that element.
 * You read the properties with the same camelCase names as before.
 * window.getComputedStyle(box) is the same thing, as window is optional.
*/


//E. What makes computed values different
//The browser converts values into a fixed form:
// CSS Written Values vs Computed Values

// You wrote                         | Computed result
// ----------------------------------|--------------------------------
// color: blue                       | "rgb(0, 0, 255)"
// width: 50%                        | "480px" (real pixels)
// font-size: 2em                    | "32px"
// margin: auto                      | A pixel value (in most cases)
// Nothing written (e.g. display)    | The default, like "block"
//So the values are always absolute and normalized, never "blue", "50%" or "2em".

//F. It is read-only and live
//1. Read-only
//cs.color = "red";   // does NOT work, because you can't write to computed styles
//To change a style, use el.style, or better, classList.

//2. Live
//The object updates automatically when the element's styles change.
const cs5 = getComputedStyle(box);
console.log(cs5.color);          // "rgb(0, 0, 255)"

box.style.color = "pink";
console.log(cs5.color);          // "rgb(255, 0, 0)"  → updated without calling it again

//G. Reading CSS variables and dash names
cs.getPropertyValue("font-size");        // "30px"   (dash name)
cs.getPropertyValue("--main-color");     // reads a CSS variable
//Use getPropertyValue for CSS variables, as a plain property won't work for them.

//H. Pseudo-elements
//The second argument lets you read ::before, ::after and similar:
const before = getComputedStyle(box, "::before");
console.log(before.content);   // e.g. '"★"'

//I. Values come back as strings
const w = getComputedStyle(box).width;   // "480px" (a string)

// To do maths, convert it:
const num = parseFloat(w);               // 480
box.style.width = (num + 20) + "px";     // "500px"

//J. el.style vs getComputedStyle
// el.style vs getComputedStyle(el)

// Feature             | el.style                      | getComputedStyle(el)
// --------------------|-------------------------------|----------------------------------
// Reads               | Only inline styles             | Final applied styles
// CSS file / classes  | Not seen                       | Seen
// Can write           | Yes                            | No (read-only)
// Unset property      | "" (empty)                     | The default value
// Value format        | As you wrote it ("blue")       | Normalized ("rgb(0, 0, 255)")
// Live                | Yes                            | Yes
// Use for             | Changing styles                | Reading the real look



