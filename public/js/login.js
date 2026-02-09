function doLogin() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let body = {
        email: email,
        password: password,
    }
    fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
    }).then(response => response.json())
        .then(data => {
            if (data.success == "true") {
                window.location.href = "/dashboard";
            } else {
                if (data.success == "temp") {
                    window.location.href = "/temporary";
                } else {
                    alert("Login failed. Please check your email and password."); return false;
                }

            }
        })
}