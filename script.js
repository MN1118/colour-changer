const buttons = document.querySelectorAll('button')
const body = document.querySelector('body')

buttons.forEach(function (buttons) {
    console.log(buttons);
    buttons.addEventListener('click', function (e) {
        console.log(e);
        console.log(e.target.id);
        if (e.target.id === "gray") {
            body.style.backgroundColor = e.target.id
        }
        console.log(e.target.id);
        if (e.target.id === "blue") {
            body.style.backgroundColor = e.target.id
        }
        console.log(e.target.id);
        if (e.target.id === "red") {
            body.style.backgroundColor = e.target.id
        }
        console.log(e.target.id);
        if (e.target.id === "green") {
            body.style.backgroundColor = e.target.id
        }
        console.log(e.target.id);
        if (e.target.id === "white") {
            body.style.backgroundColor = e.target.id
        }
        console.log(e.target.id);
        if (e.target.id === "aqua") {
            body.style.backgroundColor = e.target.id
        }
        console.log(e.target.id);
        if (e.target.id === "yellow") {
            body.style.backgroundColor = e.target.id
        }
        console.log(e.target.id);
        if (e.target.id === "pink") {
            body.style.backgroundColor = e.target.id
        }
        
        
    })
    
})