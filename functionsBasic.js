// function to calculate the square of a number
/*let square = function (num)
{
    let result = num * num;
    return result;
}
console.log(square(6))*/
let fahrenheit = function(num)
{
    let converter = (num - 32) * 5 / 9;
    return converter;
}
let answer1 = fahrenheit(32);
console.log(answer1);
let answer2 = fahrenheit(68);
console.log(answer2);