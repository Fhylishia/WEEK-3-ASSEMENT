let goal=5000;//the phone we want is 5000
let month=1;//we start in month 1
let saving=100;//in month 1 we save 100
let total=0;//our pockets is empty at the moment

while(total<goal){
    //our pocket is still less than 5000,
    total=total+saving;//put some monts savings inside
    console.log("month"+month+"saved KES"+saving+"total KES"+total);//shows what happend this month
    if(saving>=500){//if this month we saved 500 or more
        console.log("Big month!");//shout big month
    }

    saving=saving+50;//next month,save 50 more
    month=month+1;//go to next month
}

console.log("goal reached in month"+(month-1)+"with KES"+total+"!");//we finally reached 5000!