
document.getElementById("myForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    document.getElementById("message").innerHTML =
        "Registration Successful! Welcome " + name;

    console.log("Name:", name);
    console.log("Email:", email);
});
