const form = document.querySelector("#logInForm")
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("email")
    const password = document.getElementById("password")

    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();

    if(!emailValue || !passwordValue){
        alert("All feids are important")
        return;
    }

    const users = JSON.parse(localStorage.getItem('users')) || []

    const user = users.find((user) => {
        return user.emailValue === emailValue;
    })

    if(!user){
        alert("User dos not exist")
        return;
    }

    if(user.passwordValue === passwordValue){
        // Login success
        alert("Login success");
        window.location.href = "dashboard.html";
    }else{
        // Incorrect Login

        console.log("All users:", users);
        console.log("Match user:", user);
        console.log("Enter password:", passwordValue);
        console.log("Stored password:", user.password);
        alert("Incorrect password");
    }
})