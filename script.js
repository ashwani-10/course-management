const api = "http://localhost:8080";
const regName = document.getElementById("regName");
const regEmail = document.getElementById("regEmail");
const regPassword = document.getElementById("regPassword");
const btn = document.getElementById("register");

btn.addEventListener('click',async ()=>{
    const response = await fetch(`${api}/students/register`,{
        method: "POST",
        headers: {
            "Content-Type" : "application/json"
        },
        body: JSON.stringify({
            name: regName.value,
            email: regEmail.value,
            password: regPassword.value
        })
    })

    const data = await response.json();
    console.log(data);
});




function showCourses() {
    authSection.style.display = "none";
    courseSection.style.display = "block";
    logoutBtn.style.display = "inline";
}

function showRegister() {
    registerForm.style.display = "block";
    loginForm.style.display = "none";
}

function showLogin() {
    loginForm.style.display = "block";
    registerForm.style.display = "none";
}


