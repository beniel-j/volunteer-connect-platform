document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("volunteerForm");
    
    if (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();
            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            alert(`Thank you, ${name}, for registering! We will contact you at ${email}.`);
            form.reset();
        });
    }
});

