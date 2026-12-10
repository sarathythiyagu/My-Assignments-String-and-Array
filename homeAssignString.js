//Example 1
let s="Hello World";
let words = s.trim().split(" ");
let lastWord = words[words.length-1];
console.log(lastWord.length);

//Example 2
let a=" fly me to the moon ";
let words2 = a.trim().split(" ");
let lastword2 = words2[words2.length-1];
console.log(lastword2.length);

//Example 3

function anagrams(test1,test2)
{
const value1=test1.split("").sort().join("");
const value2=test2.split("").sort().join("");
return value1==value2;
}
console.log("isAnagram:", anagrams('listen', 'silent'));
console.log("isAnagram:", anagrams('hello', 'world'));