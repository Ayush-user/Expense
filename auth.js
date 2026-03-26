function registerUser() {
    let username= document.getElementById("regUsername").value.trim();
    let password= document.getElementById("regPassword").value.trim();
    let email= document.getElementById("regEmail").value.trim();
    let fullName= document.getElementById("regFullName").value.trim();

    if (username=== "" || password=== "" || email=== "" || fullName === "") {
        alert("Please fill all fields");
        return;
    }

    let user = {
        username: username,
        password: password,
        email: email,
        fullName: fullName
    };

    localStorage.setItem(username, JSON.stringify(user));
    alert("Registration Successful!");
}

function loginUser() {
    let username= document.getElementById("username").value.trim();
    let password= document.getElementById("password").value.trim();

    let storedUser= JSON.parse(localStorage.getItem(username));

    if (!storedUser) {
        alert("No user found. Please register first.");
        return;
    }

    if (username=== storedUser.username && password=== storedUser.password) {
        alert("Login Successful!");
        window.location.href = "dashboard.html";
    } else {
        alert("Invalid username or password");
    }
}


