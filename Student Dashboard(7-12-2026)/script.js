function validateLogin() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username !== "" && password !== "") {

        document.getElementById("message").innerHTML =
            "Login Successful! Welcome " + username + ".";

        document.getElementById("message").style.color = "green";

    } else {

        document.getElementById("message").innerHTML =
            "Please Enter Username and Password.";

        document.getElementById("message").style.color = "red";
    }

    return false;
}
