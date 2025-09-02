const mainline = document.querySelector(".w3-jumbo");
const mstr = "I'm Keshav Ghai.";
let chari = 0;
let secondline = document.querySelector(".requireddata");
const scn ="Web developer and Web Designer.";
let mn= 0;
function updatetext() {
    mainline.innerHTML = `<h1>I'm ${mstr.slice(3, chari)}</h1>`;
    chari++;
    if (chari <= mstr.length) {
        setTimeout(updatetext, 120);
    }
}
updatetext();
function trnstxt(){
secondline.innerHTML=`<p>Web ${scn.slice(3,mn)}<p>`;
mn++;
if(mn<=scn.length){
    setTimeout(trnstxt,100);
}
}
trnstxt();