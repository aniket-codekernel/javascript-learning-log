//K1. Inline Styles
/*
A. What is it?
 * An inline style is CSS written directly on one element through its style attribute.
 * With JavaScript you can read, add, change and remove these styles using the el.style property.
 * Analogy: a class is like a uniform shared by many people. An inline style is like writing directly on one person's shirt. It affects only that person, and it overrides the uniform.
*/

//B. The example we will use
/* <div id="box" style="color: red;">Hello</div> */
const box = document.querySelector("#box");

//C. Setting a style: el.style.property
box.style.color = "blue";
box.style.fontSize = "24px";
box.style.backgroundColor = "yellow";
//The result in HTML:
//<div id="box" style="color: blue; font-size: 24px; background-color: yellow;">Hello</div>

// D. Rule 1: use camelCase
//CSS uses dashes, but JavaScript property names can't contain a dash. So remove the dash and capitalize the next letter.
// CSS Property Names vs JavaScript Style Property Names

// CSS Name           | JS Name
// -------------------|----------------------
// color              | color
// font-size          | fontSize
// background-color   | backgroundColor
// border-radius      | borderRadius
// margin-top         | marginTop
// z-index            | zIndex
// float              | cssFloat (because float is reserved)

//box.style.background-color = "red";   // ERROR: JS reads this as subtraction
box.style.backgroundColor = "red";    // correct

//E. Rule 2: values are strings, with units
//Every value must be a string, and numbers need a unit.
box.style.width = "200px";    // correct
box.style.width = 200;        // WRONG: ignored, because there is no unit
box.style.opacity = "0.5";    // correct (opacity has no unit)
box.style.lineHeight = "1.5"; // correct (unitless is allowed here)
//With variables:
let size = 30;
box.style.fontSize = size + "px";       // string join
box.style.fontSize = `${size}px`;       // template literal

//F. Reading a style
console.log(box.style.color);   // "red" (set in the inline style)
console.log(box.style.width);   // "" (an empty string, since it was never set inline)
//Important limit: el.style only reads styles that are written inline on that element. It does not see:
/*
 * styles from your CSS file or <style> tag
 * styles from classes
 * default browser styles
*/
console.log(box.style.fontSize);   // "" (it does NOT see the CSS file)
//To read the final applied value, use getComputedStyle(), which is the next topic, K2.

//G. Removing a style
//Set it to an empty string:
box.style.color = "";
// The inline color is removed, so the element goes back to its CSS-file or default color.

//H. The style methods
// CSS Style Methods

// Method                     | What it does                          | Example
// ---------------------------|---------------------------------------|------------------------------------------------
// setProperty(name, value)   | Sets a style (uses the dash name)     | el.style.setProperty("font-size", "20px")
// getPropertyValue(name)     | Reads an inline style                 | el.style.getPropertyValue("font-size")
// removeProperty(name)       | Removes a style                       | el.style.removeProperty("font-size")
box.style.setProperty("background-color", "pink");     // dash name, not camelCase
console.log(box.style.getPropertyValue("background-color"));   // "pink"
box.style.removeProperty("background-color");

/*
Why use setProperty?
 * It lets you use the CSS dash names directly.
 * It is the only way to set CSS variables.
 * It can set !important.
*/

box.style.setProperty("color", "red", "important");
// style="color: red !important;"
box.style.setProperty("color", "red", "important");
// style="color: red !important;"




