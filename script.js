const menu=document.getElementById("menu");
const nav=document.getElementById("navLinks");

menu.onclick=function(){
    nav.classList.toggle("show");
}

document.querySelectorAll("#navLinks a").forEach(link=>{
    link.onclick=function(){
        nav.classList.remove("show");
    }
});