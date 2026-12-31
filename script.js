let button = document.getElementById("myButton");
let message = document.getElementById("message");

button.addEventListener("click", function() {

    if (message.textContent === "") {
        message.textContent = "Great! You clicked my button!";
        button.textContent = "Hide Message";
    } else {
        message.textContent = "";
        button.textContent = "Show Message";
    }

});
let themeButton = document.getElementById("themeButton");

themeButton.addEventListener("click", function() {
    document.body.classList.toggle("light-mode");
});
function updateClock() {
    let now = new Date();
    let time = now.toLocaleTimeString();

    document.getElementById("clock").textContent = time;
}

setInterval(updateClock, 1000);
updateClock();
function calculate(operator) {
    let a = Number(document.getElementById("num1").value);
    let b = Number(document.getElementById("num2").value);
    let answer;

    if (operator === "+") {
        answer = a + b;
    } 
    else if (operator === "-") {
        answer = a - b;
    } 
    else if (operator === "*") {
        answer = a * b;
    } 
    else if (operator === "/") {
        answer = b === 0 ? "Cannot divide by zero!" : a / b;
    }

    document.getElementById("result").textContent = "Answer: " + answer;
}

document.getElementById("addButton").addEventListener("click", function() {
    calculate("+");
});

document.getElementById("subButton").addEventListener("click", function() {
    calculate("-");
});

document.getElementById("mulButton").addEventListener("click", function() {
    calculate("*");
});

document.getElementById("divButton").addEventListener("click", function() {
    calculate("/");
});
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("visitorName").value.trim();
    let email = document.getElementById("visitorEmail").value.trim();
    let message = document.getElementById("visitorMessage").value.trim();

    let result = document.getElementById("formResult");

    if (name === "" || email === "" || message === "") {
        result.textContent = "Please fill all fields!";
    } else {
        result.textContent = "Thank you, " + name + "! Form completed successfully.";
    }
});
emailjs.init({
    publicKey: "LHhcJlujDBJ2Qlen5"
});
document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let result = document.getElementById("formResult");
    result.textContent = "Sending...";

    emailjs.sendForm
        "service_mhsdiuh",
        "template_gnb140v",
        this
    ).then(function() {
        result.textContent = "Message sent successfully!";
        document.getElementById("contactForm").reset();
    }, function(error) {
        result.textContent = "Message failed to send. Please try again.";
        console.log(error);
    });
});
