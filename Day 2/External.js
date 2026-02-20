function changeText() {
             document.getElementById("text").innerHTML="WEBSITE IS INTERACTIVE"
        }
function changeBackgroundcolor(){
    document.body.style.backgroundColor="light blue";
}
document.getElementById("myform").addEventListener("submit", function(e) {

    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();
    let result = document.getElementById("result");

    // Clear previous message
    result.innerText = "";

    // Empty validation
    if (name === "" || email === "" || password === "") {
        result.innerText = "All fields are required!";
        result.style.color = "red";
        return;
    }

    // Email validation
    if (!email.includes("@") || !email.includes(".")) {
        result.innerText = "Please enter a valid email!";
        result.style.color = "red";
        return;
    }

    // Password validation
    if (password.length < 6) {
        result.innerText = "Password must be at least 6 characters!";
        result.style.color = "red";
        return;
    }

    // Success
    result.innerText = "Form Submitted Successfully ✅";
    result.style.color = "green";
});
