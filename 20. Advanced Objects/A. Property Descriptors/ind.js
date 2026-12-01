//A. Property Descriptors
//Every property has hidden settings that control how it behaves.

const user = { 
    name: "Aniket",
    age:21,
    salary:235144
 };

 console.log(Object.getOwnPropertyDescriptors(user))
 /*
 {
  name: {
    value: 'Aniket',
    writable: true,
    enumerable: true,
    configurable: true
  },
  age: { value: 21, writable: true, enumerable: true, configurable: true },
  salary: {
    value: 235144,
    writable: true,
    enumerable: true,
    configurable: true
  }
}
 */

//Why does we need that because we need that is tell who object behave it will give us for thing four thing 
/*
value : 235144
writable: true
enumerable: true
configurable: true
*/


//If we want a special Key 
console.log(Object.getOwnPropertyDescriptor(user,`name`))
//See we her  Object.getOwnPropertyDescriptor ther is no s at a ending
/*
Output for a only one key
{
  value: 'Aniket',
  writable: true,
  enumerable: true,
  configurable: true
}
*/


//why does we need that value let understand
/*
flags and descriptors
1. value: The value of the property
2. Writable: If true, the value of the property can be changed
3. enumerable: If true the property is listed in loops
4. configurable: If true, the property can be deleted and this attributes can be mofifed
*/


// 1.value
//console.log(Object.getOwnPropertyDescriptor(user,`name`).value) //Aniket

// 2.writable: If its is true its means we can change a value if false we cant

// user.age = 100
// console.log(user.age) //100

// Object.defineProperty(user,`age`,{writable:false})  //Now we can not changed a value

// user.age = 21
// console.log(user.age)  //100
//It will give us 100 because we did writable false but it will not give error it siltly egore

// 3.enurerable :If true,the property is listed in loops
// for(let key in user){
//     console.log(key)
// }
 /*
name
age
salary
*/
// Object.defineProperty(user,`age`,{enumerable:false})  //Now,age is not use in loops
// for(let key in user){
//     console.log(key)
// }
/*
name
salary
*/


//3.configurable: true means is the value is true it can be delite 

//delete user.age
//console.log(user) //{ name: 'Aniket', salary: 235144 } it will delite age 

// Object.defineProperty(user,'age',{configurable:false}) //Now it will not delite
// delete user.age
// console.log(user) 


//ALL value in one

// Object.defineProperties(user,{
//     name:{writable:false,configurable:false},
//     age:{writable:false,value:40},
//     salary:{writable:false,enumerable:false}
// })
// console.log(user)

// for(let key in user){
//     console.log(key)
// }



//   DOUT
const user1 = {
    name: "Aniket",
    age: 21,
    salary: 235144
};

Object.defineProperty(user1, 'age', {
    enumerable: false,
    configurable: false
});

// Check enumerable
for (let key in user1) {
    console.log(key);
}

// Check configurable
console.log(delete user1.age);

// Check age
console.log(user1.age);









