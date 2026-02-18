function changeText() {
    document.getElementById("text").innerText = "Hello DOM"
}



function updateText() {
    document.getElementById("para").innerText = "Text updated using DOM"
}


function showName() {
    let userInput = document.getElementById("name")

    let para = document.getElementById("result")

    para.innerText = userInput.value

    userInput.value = "";
}


function dely() {
    let para1 = document.getElementById("msg")

    para1.innerText = "Welcome to Javascript"
    
}
setTimeout(dely, 2000)



function changeMessage() {
    let massege = document.getElementById("message");

    massege.innerText = "Button Clicked"
}


