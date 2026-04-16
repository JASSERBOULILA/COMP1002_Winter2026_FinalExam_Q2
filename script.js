const form = document.getElementById("form");
const name = document.getElementById("name");
const email = document.getElementById("email");
const level = document.getElementById("levels");
const  handleSubmit = (event) => {
    event.preventDefault();
    if(name.value === "" || email.value === "" || level.value === "") {
        alert("Please fill in all the fields");
        return;
    }
    alert("thank you " + name.value + " for registering!");
}
form.addEventListener("submit", handleSubmit);