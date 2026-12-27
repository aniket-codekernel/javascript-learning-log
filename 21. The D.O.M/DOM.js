//DOM is this that we see in a website means the html tags
//DOM is equal body
//DOM manuplation menas to change a anyting in a website 

/*
 * What should i learn to do a manuplation
dom manipulation
html se element select karna
text badalna
html badalna
css badalna
attribute
event listener
*/

/*
 * html se element select karna
1.Selecting elements: getElementById, getElementsByClassName, querySelector, querySelectorAll
2.getElementById, getElementsByClassName = This is a old way to do this
3.querySelector, querySelectorAll = This is a new way to do this
*/
// * getElementById
let a = document.getElementById("abcd")
//console.log(a)
//console.dir(a) //dir opens every thing like surgren

// * getElementsByClassName
//let b = document.getElementsByClassName("123")
//Because of that difference betn id and class we use Elements for class and Element for id
//console.log(b)
//console.dir(b)
//That why it will give in a ARRAY LIKE STRUCTURE NOT A ARRAY  [h2.123, h2.123, h2.123]


// * querySelector
let c = document.querySelector("h2")
//It is a querySelector not a querySelectorAll so that it will take only first h1
//console.log(c)
//console.dir(c)

// * querySelectorAll
let d = document.querySelectorAll("h2")
//It is a querySelectorAll it will take all of the h2 tags and it will give us ARRAY LIKE NOT A REAL ARRAY
//console.log(d)
//console.dir(d)

//=================================================================================================================

/*
 * text badalna
Text/content access: innerText, textContent, innerHTML
This is for we can change the element and tag of html
*/

// * innerText
//It will change a text of tags  lets decode
let e = document.querySelector("h3")
console.log(e)
console.dir(e)
// when we open a dir tags we will see lots of a values and keys  we notice that there is a innerText, textContent, innerHTML is given that why we use it
// We can also use all of that values 
/*
 * That a value present in dir

innerHTML :  "Hi this will be change"
innerText :  "Hi this will be change"
textContent :  "Hi this will be change"
*/
console.log(typeof e) //It will give us object because in dir there present in object and we acces object with a . that why we use a document. 
e.innerText = "Hi this is a innertext" //IT will change it


// * textContent
//It will also change a text there is no differnce bent a textContent and innerText
e.textContent = "Hi this is a textContent"

// * innerHTML
//This is a innerHTML there is a difference this two and innerHTML what happend in innerHTML we can change a HTML tags also not a text , text also and HTML tags
e.innerHTML = "<b>This is change by a innerHTML</b>"
//in the dir innerHTML also change innerHTML : "<b>This is change by a innerHTML</b>"

//==================================================================================================================================================================================

//html badalna
/*
 * Attribute manipulation: getAttribute, setAttribute, removeAttribute
What is a Attribute,Attribute is a thing that take anything else in tags in HTML
  

* Example

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DOM</title>
</head>
<body>
    <h1 id="abcd">Hi i am aniket</h1>

    <h2 class="123">Hi this is a first Aniket</h2>
    <h2 class="123">Hi this is a secound Aniket</h2>
    <h2 class="123">Hi this is a third Aniket</h2>
<!--we will use id for a uniqueness and we class for comoun group uniqueness-->

<h3>Hi this will be change</h3>

 
    <script src="DOM.js"></script>
</body>
</html>

*/
/*
 * Answer output of example
<!DOCTYPE html> = html is Attribute
<html lang="en"> = lang="en" is Atteibute
<meta charset="UTF-8"> = charset="UTF-8" is Atteibute
<meta name="viewport" content="width=device-width, initial-scale=1.0"> = name="viewport" content="width=device-width, initial-scale=1.0" is Atteibute
<h1 id="abcd">Hi i am aniket</h1> = id="abcd" is Atteibute
<h2 class="123">Hi this </h2> = class="123" is Atteibute
<script src="DOM.js"></script> = src="DOM.js"  is Atteibute

This is a attribute in a tags that contains different things that a sttribute
*/

// * getAttribute
//It will get let attribute og that tag
let f = document.querySelector("h4")
//console.log(f.getAttribute("id")) //aniket we will get any tags we want

// * setAttribute
//It will set the attribute of ant that tag
//console.log(f.setAttribute("id","sanjay")) //we will see in a html of browser console

// * removeAttribute
//console.log(f.removeAttribute("id")) //It will remove that atttibute we will see in a browaer console

// *CreateAttributes

//======================================================================================================================

//Dynamic DOM manipulation: createElement, appendChild, removeChild, prependChild
//Means we can create a element remover it or we can set element from starting(removeChild) and ending(prependchild)

// * CreateElement
let g = document.createElement("div")
console.log(g) //we can see in browser console but not in html
g.textContent = "Hi this element create using by a CreateElement"  
console.log(g) //we can see in browser console but not in html
document.querySelector("body").append(g) //append means in last and prepend means in a first
console.log(g) //now it will show in browser and console also

// * removechild
let parent = document.createElement("div")

let child = document.createElement("p")
child.textContent = "Hello World"
parent.appendChild(child)

console.log(parent.outerHTML)

parent.removeChild(child)

//======================================================================================================

//  - Style updates via .style and classList (add, remove, toggle)

//This is for in direct js
let h = document.querySelector("a")
//h.style.color = "red";
//h.style.backgroundColor = "pink";

//This is for when we make a file for css and this is recomend and if that element has no connect class
let i = document.querySelector("h1")
i.classList.add="sdr"

//what if class name is already given
i.classList.remove("sdr") //it will remove that class
i.classList.toggle("sdr") //t will take that class