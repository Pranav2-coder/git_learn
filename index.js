alert ("welcome to week 5")

let Changed = document.getElementById("Para")
let spara = document.getElementById("spara")
function button() {
    Changed.innerText = "Button Clicked";
}

function bgclr() {
   document.body.style.backgroundColor = "yellow";
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundPosition = "center";
}

function countNum() {
    let text = document.getElementById("spara").value;
    document.getElementById("charCount").innerText = text.length;
}

function hidepara() {
    document.getElementById("Para").style.display = "none";
}

function showpara() {
    document.getElementById("Para").style.display = "block";
}

setTimeout(function() {
    console.log("HELLO AFTER 3 SEC......");
}, 2000);