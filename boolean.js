// === - equality operator
// !== - not equal to operator
// <   - less than operator 
// >   - greater than 
// <=  - less than equal to
// >=  -greater than equal to
/*let age =  65;
let isChild = age <= 7;
let isSenior = age >= 65;
console.log(isChild);
console.log(isSenior);

let temp = 450;
if(temp >= 40)
{
    console.log("It's hot outside");
}
else if(temp >= 30 && temp <= 40)
{
    console.log("You can go ahead and play");
}
else
{
    console.log("It is freezing outside");
}*/
let isGuestOneVegan = false;
let isGuestTwoVegan = false;
if(isGuestOneVegan === true && isGuestTwoVegan === true)
{
    console.log("Here are your vegan options");
}
else if((isGuestOneVegan === true && isGuestTwoVegan === false)
      || (isGuestOneVegan === false && isGuestTwoVegan === true))
    {
        console.log("Here are some of the vegan options you might wanna look at");
    }
else{
    console.log("Here is the entire menu for you");
}