// Problem - average of an array
function average(arr){
  let sum = 0;
  let average = 0;
   for(let i =0; i < arr.length; i++){
    sum += arr[i];
   }  
    average = sum / arr.length;

    return average;
}

console.log(average([0]));

/*
PM
Problem:    Are Two Arrays Identical?

Problem Statement:    Given two arrays, determine whether they contain the same values in the same order. 

Examples:
[1,2],[1,2] → true    
[a,b],[a,c] → false    
[1],[1] → true
*/

function isEqual(arr1, arr2){

    if(arr1.length !== arr2.length){
        return false;
    }
    for(let i = 0; i < arr1.length; i++)
    if(arr1[i] !== arr2[i]){
        return false;
    }

    return true;    
}

console.log(isEqual([1,2],[1,2]));
console.log(isEqual([],[]));
console.log(isEqual([1],[1]));

// Problem Statement: return the first index if two arrarys are different or -1 if equal:

function firstDifference(arr1, arr2){
   let totalLength = 0;

   if(arr1.length <= arr2.length){
       totalLength = arr1.length;      
    }
    else if(arr2.length < arr1.length){
        totalLength = arr2.length;
    }

   
   for(let i = 0; i < totalLength; i++){
      if(!(arr1[i] === arr2[i])) return i;
   }
    
    return -1;
   }
   
console.log(firstDifference([1,2,3], [1,4,3]));
console.log(firstDifference(["a","b"], ["a","b"]));
console.log(firstDifference([5,6], [7,6]));
console.log(firstDifference([7,8,9,10],[7,8]));

// Recursion function
function recursion(n){
    if(n >= 0){
        console.log(n);
        return recursion(n -1);
    }
}

recursion(4);
recursion(8);
recursion(15);