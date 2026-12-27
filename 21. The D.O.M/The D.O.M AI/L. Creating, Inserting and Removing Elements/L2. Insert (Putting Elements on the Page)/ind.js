//L2. Insert (Putting Elements on the Page)
/*
A. What is it?
 * In L1 we created an element, but it only existed in memory and was not visible. Inserting means placing it into the DOM tree so it shows up on the page.
 * Analogy: in the LEGO example, L1 was taking a brick out of the box. L2 is sticking the brick onto the building. You also choose where it goes: at the end, at the start, before another brick, or after it.
*/

//B. The example we will use
/*
<ul id="list">
  <li id="b">B</li>
</ul>
*/
const list = document.querySelector("#list");
console.log(list)
/*
<ul id="list">
    <li id="b">B</li>
</ul>
*/

const b = document.querySelector("#b")
console.log(b) //<li id="b">B</li>

const li = document.createElement("li")
console.log(li)
li.textContent = "This is a new element created by js"
console.log(li) //<li>This is a new element created by js</li>

//C. The insert methods
// DOM Insertion Methods

// Method                  | Where it puts the new node                  | Called on
// ------------------------|---------------------------------------------|------------------------
// append()                | End inside the parent (last child)          | Parent
// prepend()               | Start inside the parent (first child)       | Parent
// before()                | Just before the element (as a sibling)      | Reference element
// after()                 | Just after the element (as a sibling)       | Reference element
// appendChild()            | End inside the parent (older method)        | Parent
// insertBefore()           | Before a given child (older method)         | Parent
// insertAdjacentHTML()     | Any of 4 positions, from an HTML string     | Reference element

//D. append(): add at the end (inside)
////list.append(li); //Now we can see a in a console of broweser 
//Inside any thing but in a end

/*
<ul id="list">
  <li id="b">B</li>
  <li>This is a new element created by js</li>     ← added last
</ul>
*/

//It accepts several items at once, and it accepts strings as well as node
////list.append(li1, li2, "some text");
//A string becomes a text node, not HTML. append("<b>x</b>") shows the literal characters.


//E. prepend(): add at the start (inside)
list.prepend(li); //It will add inside any thing but at the start
/*
<ul id="list">
  <li>NEW</li>     ← added first
  <li id="b">B</li>
</ul>
*/
//It also accepts several nodes and strings.

//F. before() and after(): add next to an element
//These put the new node outside the reference element, as its sibling.
b.before(li);
/*
<ul id="list">
  <li>NEW</li>     ← before b
  <li id="b">B</li>
</ul>
*/

b.after(li);
/*
<ul id="list">
  <li id="b">B</li>
  <li>NEW</li>     ← after b
</ul>
*/

//G. Inside vs outside (the key difference)
/*
<ul>                       ← parent
  [prepend goes here]      ← inside, at the start
  [before goes here]       ← outside b, just before it
  <li id="b">B</li>
  [after goes here]        ← outside b, just after it
  [append goes here]       ← inside, at the end
</ul>
*/
/*
Method	Relationship to the reference
append / prepend	Becomes a child of it
before / after	Becomes a sibling of it
*/

//H. The older methods (you will see them in old code and interviews)
//appendChild()
list.appendChild(li);
/*
 * It adds at the end, like append().
 * It takes one node only, with no strings and no multiple arguments.
 * It returns the node you added.
*/

//insertBefore(newNode, referenceNode)
list.insertBefore(li, b);   // put li before b, inside list
/*
 * It is called on the parent.
 * If the reference is null, it behaves like appendChild.
 * There is no insertAfter. The trick is parent.insertBefore(newNode, ref.nextSibling).
*/


// append() vs appendChild()

// Feature          | append()          | appendChild()
// -----------------|-------------------|----------------
// Several nodes    | Yes               | No
// Strings          | Yes               | No
// Returns          | Nothing (undefined)| The node
// Style            | Modern            | Older

//I. insertAdjacentHTML(): insert from an HTML string
b.insertAdjacentHTML("beforebegin", "<li>1</li>");
b.insertAdjacentHTML("afterbegin",  "<li>2</li>");
b.insertAdjacentHTML("beforeend",   "<li>3</li>");
b.insertAdjacentHTML("afterend",    "<li>4</li>");
//The four positions around <li id="b">:
/*
<li>1</li>           ← beforebegin (outside, before)
<li id="b">
  <!-- 2 goes here: afterbegin (inside, start) -->
  B
  <!-- 3 goes here: beforeend (inside, end) -->
</li>
<li>4</li>           ← afterend (outside, after)
*/

//J. An element can live in one place only
const first = list.firstElementChild;
list.append(first);   // moves the first item to the end

