// 1

 let arr1 = [10, 20];
let arr2 = [30, 40];

let result = [...arr1, ...arr2, 50];
console.log(result);

//2

let original = [1, 2, 3];
let clone = [...original];

clone.push(4);

console.log(original); 
console.log(clone);   

//3

let obj1 = { name: "A", salary: 1000 };
let obj2 = { age: 25, salary: 2000 };

let merged = { ...obj1, ...obj2 };
console.log(merged); 

//4

function sum(...nums) {
  return nums.reduce((a, b) => a + b, 0);
}
console.log(sum(1,2,3,4));

//5

function test(a, b, ...rest) {
  console.log(rest);
}
test(1,2,3,4,5);

//6
let arr = [5,10,15,20];
let [first, , , last] = arr;

console.log(first, last);

//7

let a = 5, b = 10;
[a, b] = [b, a];

console.log(a, b);

//8

let ar = [1,[2,[3,[4]]]];
let [, [, [, [val]]]] = ar;

console.log(val);

//9

let obj = { name: "John", age: 25 };

let { name: userName } = obj;
console.log(userName);

//10

let objt = { name: "John" };

let { age = 18 } = obj;
console.log(age);

//11

let arry = [1,2,3,4,5];
arry.push(6,7);

console.log(arry);

//12

let popArr = [1,2,3];
let poppedVal = popArr.pop();
console.log(poppedVal);

//13

let shiftArr = [1,2,3];
shiftArr.shift();
console.log(shiftArr);

//14

let unshiftArr = [2,3];
unshiftArr.unshift(1);
console.log(unshiftArr);

//15

let spliceArr = [1,2,3,4,5,6];
spliceArr.splice(2,2);
console.log(spliceArr);


//16

let salaryArr = [1000,2000,3000,4000,5000,6000];
let sliceRes = salaryArr.slice(3);
console.log(sliceRes);


//17

let replaceArr = [1,2,3,4];
replaceArr.splice(1,2,9,9);
console.log(replaceArr);

//18

let flatArrFull = [1,[2,[3,[4]]]];
console.log(flatArrFull.flat(Infinity));


//19

let flatOneLevel = [1,[2,[3]]];
console.log(flatOneLevel.flat(1));


//20

let insertArr = [1,2,5];
insertArr.splice(2,0,3,4);
console.log(insertArr);


//21

let searchArr = [10,50,100];
console.log(searchArr.includes(100));

//22

let indexArr = [1,2,3,4,3];
console.log(indexArr.indexOf(3,2));

//23

let lastIndexArr = [1,5,3,5,2];
console.log(lastIndexArr.lastIndexOf(5));


//24

let everyArr = [10,20,30];
console.log(everyArr.every(n=>n>0));

//25

let someArr = [10,20,60];
console.log(someArr.some(n=>n>50));



//26

let sortArr = [10,5,100,1];
sortArr.sort((a,b)=>a-b);
console.log(sortArr);

//27

let descArr = [10,5,100,1];
descArr.sort((a,b)=>b-a);
console.log(descArr);

//28

let empArr = [{sal:300},{sal:100},{sal:200}];
empArr.sort((a,b)=>a.sal-b.sal);
console.log(empArr);


//29

let revArr = [1,2,3];
revArr.reverse();
console.log(revArr);

//30

let arrsort = [10, 5, 100, 1];
console.log(arrsort.sort());



//31

[1,2,3].forEach(n=>console.log(n));

//32

console.log([1,2,3].forEach(n=>n*2)); 

//33

let mapRes = [1,2,3].map(n=>n*2);
console.log(mapRes);

//34

let upperNames = ["a","b"].map(x=>x.toUpperCase());
console.log(upperNames);

//35

let empSal = [{sal:100},{sal:200}];
console.log(empSal.map(e=>e.sal));

//36

console.log(empSal.filter(e=>e.sal>100));

//37

console.log([1,2,3,4].filter(n=>n%2===0));

//38

console.log(["hello","javascript"].filter(s=>s.length>5));

//39

console.log([10,60,30].find(n=>n>50));

//40

let q40 = [{sal:100},{sal:150}];
console.log(q40.find(e=>e.sal<200));



//41

console.log([10,20,30].reduce((a,b)=>a+b,0));


//42

console.log([10,50,30].reduce((a,b)=>a>b?a:b));

//43

console.log([1,2,3].reduce(a=>a+1,0));

//44

let objFromArr = ["a","b"].reduce((acc,val)=>{
  acc[val]=true;
  return acc;
},{});
console.log(objFromArr);

//45

let empReduce = [{sal:100},{sal:200}];
console.log(empReduce.reduce((a,b)=>a+b.sal,0));



//46

console.log([1,2,3].toString());

//47

console.log([1,2,3].join(" - "));

//48

console.log("1,2,3".split(","));

//49

console.log([1,[2,3]].flat().join(","));

//50

console.log(["I","am","JS"].map(w=>w).join(" "));



//51

let cartItems = [{price:100},{price:200}];
console.log(cartItems.reduce((a,b)=>a+b.price,0));

//52

let productsArr = [
  {name:"phone",price:1000},
  {name:"pen",price:50}
];

console.log(productsArr.filter(p=>p.price<500));

//53

console.log(productsArr.filter(p=>p.name.includes("phone")));

//54

let dupArr = [1,2,2,3];
let uniqueArr = [...new Set(dupArr)];
console.log(uniqueArr);


//55

let groupEmp = [{sal:100},{sal:300},{sal:700}];
let grouped = groupEmp.reduce((acc,e)=>{
  let key = e.sal < 300 ? "low" : "high";
  acc[key] = acc[key] || [];
  acc[key].push(e);
  return acc;
},{});
console.log(grouped);
