const parent = document.getElementById("parent");
let body = document.getElementById("body");

parent.addEventListener('click' , (e)=>{

    let timeColor = e.target;
    body.style.backgroundColor=timeColor.id;
    
})