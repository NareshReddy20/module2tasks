// function showMessage()
// {
//     console.log("hello")
// }
// showMessage();

// let hiMessage=function()
// {
//     console.log("hi")
// }
// hiMessage()

let myContainerEle=document.getElementById("myContainer");

let h1Ele=document.createElement('h1');
h1Ele.textContent="Welcome to Gprec College";
document.body.appendChild(h1Ele);

let buttonEle=document.createElement('button')
buttonEle.textContent="Go To Other College";
document.body.appendChild(buttonEle)

buttonEle.onclick=function()
{
    h1Ele.textContent="Welcome to RGM College";
    h1Ele.classList.add("heading")
}
