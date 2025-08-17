let heading=document.getElementById("heading");
let img=document.getElementById("img");
let btn=document.getElementById("btn");

let img1=document.getElementById("img");
let btn1=document.getElementById("btn");

setInterval(()=>{
    heading.style.color=heading.style.color == "brown" ? "black" : "brown";
},1000);

img.style.display = "none";

btn.addEventListener("click",()=>{
  if (img.style.display == "none")
  {
    img.style.display="block";
    btn.textContent="Hide";
  }
  else{
    img.style.display="none";
    btn.textContent="Click";
  }
})


/*img1.style.display = "none";

btn1.addEventListener("click",()=>{
  if (img1.style.display == "none")
  {
    img1.style.display="block";
    btn1.textContent="hide";
  }
  else{
    img1.style.display="none";
    btn1.textContent="click";
  }
})*/
