//F2. Modern methods (CSS selectors)
/*
. What is it?
The modern methods also find elements in the DOM, but you search the same way you write CSS. You don't need a different method for id, class or tag. One method handles everything.
*/

/*
The 2 modern methods

Method              | Returns
--------------------|------------------------------------------
querySelector()     | The first matching element (or null)
querySelectorAll()  | All matching elements (NodeList)
*/

/*
 * The selector is written like CSS
 * CSS Selectors for DOM Methods (querySelector & querySelectorAll)

You want          | Selector       | Example
------------------|----------------|---------------------------
By id              | #              | "#title"
By class           | .              | ".note"
By tag             | Nothing        | "p"
By attribute       | [ ]            | "[type='radio']"
Inside something   | Space          | ".card p"
Direct child       | >              | "ul > li"
Multiple selectors | ,              | "h1, h2"
nth item           | :nth-child()   | "li:nth-child(2)"
*/

//Compare with the classic ones
document.getElementById("title");     // classic: no #
document.querySelector("#title");     // modern: # needed

const a = document.querySelector(".note");   // only the FIRST match
first.textContent = "Changed";  // "One" becomes "Changed"
/*
 * It returns one element, the first one found.
 * It returns null if nothing matches
*/

const b = document.querySelector(".missing");
console.log(b);              // null
b.textContent = "Hi";        // ERROR: can't use null
//Always check for null if you aren't sure the element exists.

// querySelectorAll
/*
 * It returns a NodeList.
 * forEach works on it. This is easier than classic collections.
 * It returns an empty NodeList (not null) if nothing matches.
 * It is static: a snapshot taken at that moment.
*/

//Static vs live (the main difference)
const items = document.querySelectorAll(".item");
console.log(items.length);   // 2

const div = document.createElement("div");
div.className = "item";
document.body.append(div);

console.log(items.length);   // still 2 → does NOT update

/*
A static NodeList does not update when the page changes later. Run the query again if you need fresh results.
*/

//Search inside one element only
//You can call these methods on any element, not just document:
const card = document.querySelector(".card");
const title = card.querySelector("h2");    // looks ONLY inside .card
//This is useful when the same class appears in many places.

/*
 * A small gotcha
 * querySelector and querySelectorAll only accept valid CSS selectors. A wrong one throws an error:

 * document.querySelector("#1abc");   // ERROR: ids can't start with a number in CSS
*/

/*
Feature             | Classic                         | Modern
--------------------|---------------------------------|--------------------------------
Methods             | getElementById(),               | querySelector(),
                    | getElementsBy...                | querySelectorAll()
Selector style      | Plain name ("note")             | CSS style (".note")
Returns many as     | HTMLCollection                  | NodeList
Live or static      | Live                            | Static
forEach()           | No                              | Yes (NodeList)
If nothing found    | null / empty collection         | null / empty NodeList
Flexibility         | Low                             | High (any CSS selector)
Speed               | Slightly faster                  | Slightly slower (negligible)
 */




