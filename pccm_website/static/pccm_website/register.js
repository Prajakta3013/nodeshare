function validateRegistrationForm() {
    const username = document.querySelector("[name='username']").value.trim();
    const email = document.querySelector("[name='email']").value.trim();
    const password = document.querySelector("[name='password']").value;
    const confirmation = document.querySelector("[name='confirmation']").value;

    let errors = [];

    if (!username) {
        errors.push("Username is required.");
    }
    if (!email) {
        errors.push("Email is required.");
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
        errors.push("Invalid email format.");
    }
    if (!password) {
        errors.push("Password is required.");
    } else if (password.length < 6) {
        errors.push("Password must be at least 6 characters.");
    }
    if (confirmation !== password) {
        errors.push("Passwords do not match.");
    }

    if (errors.length > 0) {
        alert(errors.join("\n"));
        return false; // validation failed
    }
    return true; // validation passed
}

// Attach the function to your form submit event
document.querySelector("form").addEventListener("submit", function(e) {
    if (!validateRegistrationForm()) {
        e.preventDefault(); // prevent form submission if validation fails
    }
});