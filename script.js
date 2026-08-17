const cursor=document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";
cursor.style.top=e.clientY+"px";

});

const words=[
"Web Developer",
"CSE Student",
"JavaScript Developer",
"Frontend Developer"
];

let i=0;
let j=0;
let current="";
let isDeleting=false;

function type(){

current=words[i];

if(isDeleting){

j--;

}else{

j++;

}

document.querySelector(".typing").textContent=current.substring(0,j);

if(!isDeleting && j==current.length){

isDeleting=true;

setTimeout(type,1200);

return;

}

if(isDeleting && j==0){

isDeleting=false;

i++;

if(i==words.length){

i=0;

}

}

setTimeout(type,isDeleting?60:120);

}

type();

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{

opacity:0,

transform:"translateY(80px)"

},

{

opacity:1,

transform:"translateY(0)"

}

],{

duration:900,

fill:"forwards"

});

}

});

});

document.querySelectorAll("section").forEach(sec=>{

observer.observe(sec);

});