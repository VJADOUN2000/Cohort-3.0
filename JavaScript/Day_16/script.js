var a= [45, 75,42,96]

var arr =["ajay","chintu","vijay"]

console.log(a);

sum =0;

a.forEach(function(val,index){
    sum += val;
    console.log(val, index);
})

console.log(sum);

// ForEach - iteration


//====================Map===================>

// map is also same as forEach but it returns the value or modified value in new array

 var arr2 =a.map(function(val){
    return val*3
})

console.log(arr2)


var ary = [45,887,656,121,549]

var arr4 = ary.map(function(ele){
    return ele*3
})

console.log(arr4);