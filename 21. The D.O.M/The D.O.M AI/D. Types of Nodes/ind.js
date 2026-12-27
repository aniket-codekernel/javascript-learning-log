//D. Types of Nodes
//Everything in the tree is a node.
//A. Node vs Element
//Node is the general word for anything that lives in the DOM tree. Element is one specific kind of node: an HTML tag
/*
Analogy: Vehicle vs Car.

Every car is a vehicle.
But not every vehicle is a car (bikes, buses and trucks are vehicles too).
*/

//So "Text and comments are nodes only" means they are in the tree, but they are not tags, so they are not elements.

/*
 * What is nodeType
 * Every node has a property called nodeType. It is a number that tells you what kind of node it is.
 * The numbers are fixed codes made by the DOM standard. Think of them like ID card numbers for types.
 * DOM Node Types

Number | Node Type         | Example
-------|-------------------|-----------------------------------------------
1     | Element           | <div>, <p>
2     | Attribute         | class="box"
3     | Text              | The text inside a tag
8     | Comment           | <!-- note -->
9     | Document          | document
11    | DocumentFragment  | A container made by createDocumentFragment()
The two you will use most are 1 (Element) and 3 (Text).
*/
