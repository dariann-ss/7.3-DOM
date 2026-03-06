console.log("Script started")

function changeColor (){
    console.log("click")

    let color = prompt("Enter A New Color For The Poem");

    let changeColor = document.getElementById("poem");
    changeColor.style.color = color;
}

function changeFontSize () {
    console.log("click")

    let fontSize = prompt("Enter A New Font Size");

    let changeFontSize = document.getElementById("poem");
    changeFontSize.style.fontSize = fontSize;
}