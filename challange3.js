let marks =[78,45,-5,92,60,101,55,38];//marks for the 8 students
let good =0;//how many marks are real
let passed=0;//how many have passed
let failed=0;//how many have failed
let total=0;//to add all good marks together
let highest=0;//the biggest marks
let topstudent=0;//who got the highest mark

for(let a=0;a<marks.length;a++){//go through each student one by one
 let mark=marks[a];//this students mark
 let num=a+1;//students number, starts at 1 
 
 if(mark<0||mark>100){//if mark is fake, less than 0 or more than 100
    console.log("student"+num+":invalid mark,skipped");//say it is fake
    continue;//skip this student go to next student
 }

good=good+1;//this mark is real,count it
total=total+mark;//add this mark to total

if(mark>highest){//if this mark is bigger than the biggest we have 
    highest=mark;// this is now the biggest
    topstudent=num;//remember who got it
}

let grade="";//empty box for grade

if(mark>=80){//if mark is 80 or more
    grade="A";//grade is A
    }else if(mark>=70){//if mark is 70 or more
    grade="B"//grade is B
    }else if(mark>=60){//if mark is 60 or more
    grade="C"//grade is C    
    }else if(mark>=50){//if mark is 50 or more
    grade="D"//grade is D   
    }else{//if nothing is above
    grade="E"//grade is E    
    }

    let result="";//empty box for pass or fail

    if(mark>=50){//if mark is 50 or more
     result="pass";//they passed
     passed=passed+1;//add 1 to passed   
    }else{//if less than 50
     result="Fail";//they fail
     failed=failed+1;//add 1 to failed   
    }

    console.log("student"+num+":"+mark+"-grade"+"("+result+")");//show this student
}

console.log("---------------");//line to separate
console.log("validmarks:"+good);//show how many were real
console.log("passed:"+passed);//show how many passed
console.log("failed:"+failed);//show how may failed
console.log("Average:"+(total/good).toFixed(1));//total divided by good, 1 decimal
console.log("Highest:"+highest+"(student"+topstudent+")");//show highest and who

