//how to concatenate two arrays


let array1= ["item1","item2"]

let oneMoreArray = ["arish"]

// let array2=[...array1,...oneMoreArray, "item3","newitem"]      method 1       

// let array2=array1.slice(0).concat(["itemZ","itemH"])           method 2

// let array2=[].concat(array1,oneMoreArray,"item0")              method 3

array1.push("item3")
console.log(array1)
console.log(array2)