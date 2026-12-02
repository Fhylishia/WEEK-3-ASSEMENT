//challange 1: Chai and Mandazi counter - 1 to 30 and shout chai Mandazi or both
let bothcount= 0;
 
//loop to count from 1 to 30, one number at a time
for(let i=1;i<=30;i++){ 
if(i%3===0&& i%5===0){
    console.log("Chai & Mandazi");
    bothcount=bothcount+1;
 }else if(i % 3===0){
    console.log("chai");
 }else if(i % 5===0){
    console.log("Mandazi");
 }else{
    console.log(i);
 }
}

console.log("we shouted Chai & Mandazi" + bothcount + "times");