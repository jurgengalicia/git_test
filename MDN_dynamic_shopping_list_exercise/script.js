// const output = document.querySelector(".output");

// const testArray = [5, 3, 8, 1];

// // camelize("background-color") = backgroundColor
// function camelize(dashedString){
//   const dashedList = dashedString.split('-');
//   const resultList = [dashedList[0]];
//   for(let x = 1; x < dashedList.length; x++){
//     const currentWord = dashedList[x];
//     resultList.push(currentWord.charAt(0).toUpperCase() + currentWord.slice(1));
//   }
//   return resultList.join("");
// }

// function filterRange(arr, a, b){
//   return arr.filter(x => x>=a && x<=b);
// }

// let modifyableArray = [5, 3, 8, 1];
// function filterRangeInPlace(arr, a, b){
//   for(let x = 0; x < arr.length; x++){
//     if(a < arr[x] || b > arr[x]){
//       modifyableArray.splice(x,1)
//       x--;
//     }
//   }
// }

// function inplaceSort(arr){
//   arr.sort((a,b)=> a<=b);
// }

// function copySorted(arr){
//   return arr.slice().sort()
// }

// let simple_arr = [1,2,3];
// let shuffle = function (arr){
//   let orderList = [];
//   let resultArr = [];
//   while(orderList.length < arr.length){
//     let randNum = Math.floor(Math.random() * arr.length);
//     if(!orderList.includes(randNum)){
//       orderList.push(randNum);
//     }
//   }
//   for(let x = 0; x < arr.length; x++){
//     resultArr.push(arr[orderList[x]]);
//   }
//   return resultArr
// }

// function uniqueFilter(arr){
//   let resultArr = [];
//   for(item of arr){
//     if(!resultArr.includes(item)){
//       resultArr.push(item)
//     }
//   }
//   return resultArr;
// }

// let strings = ["Hare", "Krishna", "Hare", "Krishna",
//   "Krishna", "Krishna", "Hare", "Hare", ":-O"
// ];

// //output.textContent = uniqueFilter(strings);


// let parentDiv = document.querySelector("#parent");

// let childPara = document.createElement("p")
// childPara.textContent = "Hey I'm red!"
// childPara.style.color = "red"

// let childH3 = document.createElement("h3")
// childH3.textContent = "I'm a blue H3!"
// childH3.style.color = "blue"

// let childDiv = document.createElement("div")
// childDiv.style.border = "1px solid black"
// childDiv.style.backgroundColor = "pink"

// let grandchildchildH1 = document.createElement("H1")
// grandchildchildH1.textContent = "I'm in a div"
// let grandchildchildP = document.createElement("p")
// grandchildchildP.textContent = "ME TOO!"

// childDiv.appendChild(grandchildchildH1)
// childDiv.appendChild(grandchildchildP)


// parentDiv.appendChild(childPara);
// parentDiv.appendChild(childH3);
// parentDiv.appendChild(childDiv);

//  let textBox = document.getElementById('message');
// textBox.addEventListener('keydown', (event) => {
//     console.log(`key=${event.key},code=${event.code}`);

// });


// const btn = document.querySelector("#btn");
// btn.addEventListener("click", function(e) {
//   e.target.style.backgroundColor="blue";
//   console.log(e);
// })



const button = document.querySelector("#addButton");
const inputBox = document.querySelector("#item");
const uList = document.querySelector("#unorderedList");

button.addEventListener("click", (e) =>{
    e.preventDefault();
    let grabbedInput = inputBox.value;
    inputBox.value = "";
    let listItem = document.createElement("li");
    let listLabel = document.createElement("span");
    let delButton = document.createElement("button");
    listLabel.textContent = grabbedInput;
    delButton.textContent = "delete";
    listItem.appendChild(listLabel);
    listItem.appendChild(delButton);
    uList.appendChild(listItem);
    delButton.addEventListener("click", (e) => {
        delButton.parentElement.remove();
        inputBox.focus();
    })
    inputBox.focus();
})