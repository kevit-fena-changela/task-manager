const form = document.querySelector("#signUpForm")
form.addEventListener("submit", (event) => {
    event.preventDefault();

    console.log("Form Submit")

    const username = document.getElementById("name")
    const email = document.getElementById("email")
    const password = document.getElementById("password")

    const nameValue = username.value.trim();
    const emailValue = email.value.trim();
    const passwordValue = password.value.trim();


    if(!nameValue || !emailValue || !passwordValue){
        alert("All feilds are required");
        return;
    }
        if(passwordValue.length < 8){
            alert('Password must be at least 8 characters long.');
        return;
    }


    const users = JSON.parse(localStorage.getItem('users')) || [];

    users.push({username: nameValue,
                email: emailValue,
                password: passwordValue});

    localStorage.setItem('users', JSON.stringify(users));

    alert("User signed up successfully")
    
    setTimeout(() => {
          window.location.href = 'login.html';
      }, 1000);

    
})