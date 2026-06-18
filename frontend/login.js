const loginBtn = document.getElementById("loginBtn")
console.log(loginBtn)
loginBtn.addEventListener("click", function () {
    event.preventDefault()
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value
    // console.log(localStorage.getItem("user"))
    // console.log(localStorage.getItem("users"))
    if(email==="" || password===""){
        alert("Please fill all the fields")
        return
    }
    const users = JSON.parse(localStorage.getItem("users")) || []
    const matchedUser = users.find(function(user){
        return user.email === email && user.password === password
    })
    // console.log(matchedUser)
    if(matchedUser) {
        alert("Login Successful")
        window.location.href="index.html"
    }
    else{
        alert("Invalid email id or password")
    }
})