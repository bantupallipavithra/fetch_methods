// let arr1=[1,2,3,4,5];
// arr[0]=1
// console.log(arr.length);
// console.log(arr.at(-1));
// let arr2=['a','b']
// console.log(arr1.concat(arr2));
 
// splice(start position ,deletecount,added item1,item2.....lo
// arr1.splice(1,0,"js");
// console.log(arr1);
// console.log(arr1.slice(1,3));
// arr1.push("hello")
// console.log(arr1.push());
// arr1.pop()
// console.log(arr1.pop());

// arr1.shift();
// console.log(arr1.unshift());

// arr1.sort()
// console.log(arr1.toString());

// console.log(arr1.join("-"));
// arr1.copyWithin(1,2)
// console.log(arr1);

// let arr2=[7,8,9,4]
// console.log(arr1.flat());

// console.log(arr1.includes(3));
// console.log(arr1.indexOf(2));
// console.log(arr1.lastIndexOf(5));

// let movies=["war2","coolie","rrr","planb","pushpa"]
//  for(let i=0;i<=movies.length-1;i++){
//     console.log(movies[i]);
//  }

// for(let index in movies){
//     console.log(index+"->"+movies[index]);
// }

// for(let movie of movies){
//     console.log(movie);
// }

// let a=[1,2,3,4,5]
// a.pop()
// a.shift()
// console.log(a);

// let a=[1,2,3,4,5]
// let rev=[]
// for(let i=a.length-1;i>=0;i--){
//      rev.push(a[i])    
// }
// console.log(rev);

// let b=[12,3,5,6,22,56,29];
// let even=0;
// let odd=0;
// for(let i=0;i<=b.length-1;i++){
// if(b[i]%2==0){
//   even=b[i]+even;
//   console.log(b[i]);
// }else if(b[i]%2!=0){
//   odd=b[i]+odd;
//   console.log(b[i]); 
// }
// }
// console.log("Even sum:"+even);
// console.log("odd sum:"+odd);

/**
 * array iterative method
 * map
 * filter
 * foreach
 * find
 * some
 * 
 * arr.method(callback)
 */
// let arr=[1,2,3,4,5]
// arr.forEach((ele,index,arr)=>{
//   console.log(ele,index,arr);
// })


// let arr = ["Pavithra", "mahisha", "triveni", "madhu"];
// let emp=[]
// for(let i=0;i<arr.length;i++){
//     emp.push(arr[i].toUpperCase)
// }
// console.log(arr);
// arr.forEach(ele=>console.log(ele.toUpperCase())
// );

// let ref=arr.map(ele=>ele.toUpperCase())
// console.log(ref);

// let arr=[1,2,3,4,5]
// let ref=arr.map(ele=>ele**3)
// console.log(ref);

// foreach is not consider empty spaces
// let arr=[1,2,,3,4]  
// arr.forEach(ele=>console.log(ele))

// let arr=[1,2,3,4,5,,]
// function even(){
//     console.log("hello there");
// }
// arr.forEach(even)

// let arr=[1,2,3,4,5]
// let ref=[]
// for( i=0;i<arr.length;i++){
//     if(arr[i]%2==0){
//         ref.push("even:"+arr[i]**2)
//     }else
//        ref.push("odd:"+arr[i]**2)
// }
// console.log(ref);

// let res=arr.map(ele=>ele%2==0?"even":"odd")
//  console.log(res);
 
// let arr=[1,2,3,4,5]
// let res=[]
// for(let i=0;i<arr.length;i++){
//     if(arr[i]%2==0){
//      res.push(arr[i])
//     }
// }
// console.log(res);


// let arr = [1, 2, 3, 4, 5];
// const getEvenNumbers = (array) => {
//     let res = [];
//     for (let i = 0; i < array.length; i++) {
//         if (array[i] % 2 === 0) {
//             res.push(array[i]);
//         }
//     }
//     return res;
// };
// let result = getEvenNumbers(arr);
// console.log(result);


// let promise1=new Promise((resolve,reject)=>{
//     resolve("hello there")
// })
// function x(){
//     return promise1.then(ele=>ele)
// }
// // console.log(x());
// x().then(ele=>console.log(ele))



function x(){
    return Promise.resolve("hello")
}
console.log(x().then(res=>console.log(res)
));

















