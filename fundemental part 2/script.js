// strict mode : see line two a code of strict mode
// 'use strict';           // Important a lot
// actully we use this code from two reasons :
// 1.help us introduce the bugs into our code
// 2. get a error message in console and get a message to some condition or other word reserve Javascript like if because it is function and private and interface
// so we must use this code the first line

// Functions
//  invoking / calling / running function : all of them same one meaning
// how does it work ? first we defining the function and select the name for funcrion then we use the name ==> he();
// shape of function:
//  function name(params) {
//  }
// function lala(){
// console.log("you stop it to what?");
// }
// lala();

// params : parameters  and when we use a value for paramaters we called argument
// function name(params) {
// }
// actully we make a generic function and then we use and change a value of them in line codes after
// function fruit(apple , orange) {
// console.log(apple,orange);
// const juice = `juice with ${apple} and ${orange} orange.`;
// return juice;
// }
//  const process = fruit(5,0);    // name of generic function : fruit   argument : 5 , 0
//  console.log(process);
//  i do not sure about return but i think that works like store . when we use return basically we output the value and when we do not need it and do not use it actully input
// how can we use it ? we must define a value and then put the name of function and put argument if we need it

// Function Declaration
// function Age1(Birthday) {
// return 2037-Birthday;
// }
// const AAge1 = Age1(1991) ;
// console.log(AAge1);

// Function expression
// const Age2 = function (Birthday) {
// return 2037-Birthday
// }
// const AAge2 = Age2(1991);
// console.log(AAge2);
// we can use both of console.log ==> AAge1 , AAge2
// console.log(AAge1 , AAge2);

// important  important
// the differece of declaration and expression are : expression we store the value and we do not have any name (without name)
// big different of both function is : declaration  ==> we can change a line console.log up to the functuion  but in expression ==> we can not do this because the process that name is hosting

// actually we have a third function : the third function is Arrow function
// Arrow function like expression funtion but it is easier and faster that other function
// point : no brace and automatically have a return and we don't need to write them
// Arrow Function :
//  const AAge3 = Birthday => 2037 - Birthday;
//  const age3 = AAge3(1991);
//  console.log(age3);

// Dot vs Bracket Notation
//  Q ==> Question
// const AliveDead = {
// Age : "18",
// Name : "No one",
// Job : "... he do not know if he now and do not tell us he will be die" ,
// Worke : " 5050",
// Friends:['me' , 'i' , 'and am'] ,
// Number: 5050
// }
// const Q = prompt( ' choice : Age , Name , Job , Work , Friends , Number');
// if (AliveDead[Q]) {
// console.log(AliveDead[Q]);
// } else{
// console.log("No you must be choice the one of thing in the Q");
//
// }
//

//  for lOOP keeps running while condition is True

// console.log(`lifting weight repetition 1`);
// console.log(`lifting weight repetition 2`);
// console.log(`lifting weight repetition 3`);
// console.log(`lifting weight repetition 4`);
// console.log(`lifting weight repetition 5`);
// console.log(`lifting weight repetition 6`);
// console.log(`lifting weight repetition 7`);
// console.log(`lifting weight repetition 8`);
// console.log(`lifting weight repetition 9`);
// console.log(`lifting weight repetition 10`);

// this one is better than write 10 console.log :
// for (let rep = 1; rep <= 10; rep++) {
// console.log(`lifting weight repetition${rep} `);
// }

// looping array breaking and Continuing
// const abol = [
// 'jina',
// 'hamedan',
// true,
// ['stiven' , 'bob']
// ];
//
//
// for (let i = 0 ; i < abol.length ; i++ ) {
// console.log(abol[i] , typeof abol[i]);
// }

// const years = [1998 , 1992 , 1987] ;
// const ages = [] ;
// for (let i = 0; i < years.length; i++) {
// ages.push( 2037 - years[i]);
// }
// console.log(ages);
//   to statement of loop ==> 1.continue  2.break
// const abol = [
// 'jina',
// 'hamedan',
// 23,
// true,
// ['stiven' , 'bob']
// ];
// console.log("---continue---");

// for (let i = 0; i < abol.length; i++){
// if ( typeof abol[i] !== 'string') continue ;
// console.log(abol[i] , typeof abol[i]);
// }
// console.log("---Break---");
// for (let i = 0; i < abol.length; i++){
// if ( typeof abol[i] === 'number') break ;
// console.log(abol[i] , typeof abol[i]);
// }

// loop backward and loops in loops

// loop backward
//  const abol = [
// 'jina',
// 'hamedan',
// 23,
// true,
// ['stiven' , 'bob']
// ];
// for(i = abol.length-1 ; i >=0 ; i--){
// console.log(i , abol[i]);

// }

// loops in loops ==> forexample : we have three exerecise and 5 repitition , so we need a loop inside a loop  (loops in loops)
//  loops in loops ==>
//  for (){
//    for(){  }}

// for(let exercise = 1 ; exercise <4 ; exercise++){
// console.log(`----starting exercise ${exercise}----`);
//
// for (let rep = 1 ; rep < 6 ; rep++) {
// console.log(` Exercise ${exercise} :lifting weight repitition ${rep}`);
//
// }
// }

// the while loop
// it is work different . for and while loops both of them can be useful to recycle and repetition all of we want to show it . but these are a lot of difference in term of writing
//example :
// let rep = 1;
// while (rep <= 10) {
// console.log(`lifting weights repitition ${rep}`);
// rep++;
// }

const calcTip = function (bill) {
  return bill >= 50 && bill <= 300 ? bill * 0.15 : bill * 0.2;
};

const bills = [22, 295, 176, 440, 37, 105, 10, 1100, 86, 52];
const tips = [];
const totals = [];

for (let i = 0; i < i.length; i++) {
  const tip = calcTip(bills[i]);
  tips.push(tip);
  totals.push(tip + bills[i]);
}

console.log(bills, tips, totals);

const calcAverage = function (arr) {
  let sum = 0;
  for (let i = 0; i < arr.length; i++) {
    // sum = sum + arr[i];
    sum += arr[i];
  }
  return sum / arr.length;
};

console.log(calcAverage([2, 3, 7]));
console.log(calcAverage(totals));
console.log(calcAverage(tips));