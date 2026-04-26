document.getElementById('registrationForm').addEventListener('submit', function (e) {
    e.preventDefault();


    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();


    if (name === "" || email === "" || password === "") {
        alert("Please fill in all fields.");
    } else {
        alert("Registration Successful!");

        this.reset();
    }
});
