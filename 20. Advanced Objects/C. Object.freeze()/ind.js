// //Object.freeze()
// //It will freeze() everything we will not change anything change vaule add value or delite value we cant do anything


// const user = {
//     name:"aniket",
//     age:22
// }
// console.log(user)
// console.log(user.name = "coder")
// console.log(user.place = "austria")
// console.log(delete user.age)
// console.log(user)  //Se we can do anything 


const freee = {
    role:"SDE3",
    future:"AI/ML"
}
// console.log(Object.freeze(freee));

// console.log(freee)
// console.log(freee.role = "coder")
// console.log(freee.place = "austria")
// console.log(delete freee.future)
// console.log(freee)



const sea = {
    role:"SDE3",
    future:"AI/ML"
}
 console.log(Object.seal(sea));

console.log(sea)
console.log(sea.role = "coder")
console.log(sea.place = "austria")
console.log(delete sea.future)
console.log(sea)
//We can change only not else 








