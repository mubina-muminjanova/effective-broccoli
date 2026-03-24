// Functions
// JS da funksiyalar function kalit so'zi bilan boshlanadi
// parametr - funsiyaga kiruvchi ma'lumot - input
// return - natija qaytarish
// return dan keyin hech qanday kod yozish mumkin emas

// Function declaration
// function myFn(a) { // input
//     return a * 2 // output
// }

// console.log(myFn(10))

// function nameLength(name) {
//  return name.length
// }

// console.log(nameLength('Mubina'));
// console.log(nameLength('Diana'));
// console.log(nameLength('Diyar'));

function countSheep(num) {
    let arr = []
    let count = 0
    if(num>0){
         while(count < num) {
        arr.push(`${count+1} sheep...`);
        count = count + 1
    }
    }else {
        return ''
    }
    return arr.join('');
}

countSheep(3)

myFn(20)
myFn(30)
myFn(100)