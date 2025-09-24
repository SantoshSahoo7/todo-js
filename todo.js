let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let inp = document.querySelector("input");

btn.addEventListener("click", function(){
    let item = document.createElement("li");
    item.innerText = inp.value;

    let delBtn = document.createElement("button");
    delBtn.innerText = "delete";
    delBtn.classList.add("delete"); //add delete class to every list

    item.appendChild(delBtn);
    ul.appendChild(item);
    inp.value ="";
});

ul.addEventListener("click",function(event){
    if(event.target.nodeName == "BUTTON"){
        console.log("delete");
        let listItems = event.target.parentElement;
        listItems.remove();
    }
});




// let delBtns = document.querySelectorAll(".delete");
// for(del of delBtns){
//     del.addEventListener("click", function(){
//         console.log("element deleted");
//         // let parent = this.parentElement;
//         // parent.remove();
//     });
// }
