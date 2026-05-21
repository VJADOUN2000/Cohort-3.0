console.log("Hello");
console.warn("Hello warning");
console.error("Hello error");
console.table([12,45,8,4])



//Type coercion

//Implicit 
//EXplicit Number(prompt("Enter your age"));


var v =14;

v+=45;
console.log(v)

//Question

var math = Number(prompt("Enter marks"));
var physics = Number(prompt("Enter marks"));
var chemistry = Number(prompt("Enter marks"));

var average = (math +physics+chemistry)/3;

if(average>=85){
    console.log("You can get scholarship")
}

else{
    console.log("Not eligible")
}


console.log(54>45?"Hello":" Bye")