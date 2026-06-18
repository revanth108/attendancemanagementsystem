const regBtn = document.getElementById("regBtn")
// console.log(rePassword);
regBtn.addEventListener("click", function () {
    event.preventDefault()
    const name = document.getElementById("name").value
    // console.log(name)
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value
    const rePassword = document.getElementById("rePassword").value
    if (name === "" || email === "") {
        alert("Please fill all the fields")
        return
    }
    if (password !== rePassword) {
        alert("Password do not match")
        return
    }
    const user = {
        name: name,
        email: email,
        password: password
    }
    // localStorage.setItem("user", JSON.stringify(user))
    const users = JSON.parse(localStorage.getItem("users")) || []
    users.push(user)
    localStorage.setItem("users",JSON.stringify(users))
    alert("Registration Successful")
    window.location.href = "login.html"
})

