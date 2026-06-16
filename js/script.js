document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("name").value;
            const email = document.getElementById("email").value;

            alert("Thank you " + name + "! Your message has been received. We will contact you through " + email + ".");

            contactForm.reset();
        });
    }

    const emergencyForm = document.getElementById("emergencyForm");

    if (emergencyForm) {
        emergencyForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const emergencyName = document.getElementById("emergencyName").value;
            const emergencyEmail = document.getElementById("emergencyEmail").value;

            alert(
                "Thank you " + emergencyName +
                "! We have received your emergency report. A confirmation message has been sent to " +
                emergencyEmail +
                ". Help is on the way!"
            );

            emergencyForm.reset();
        });
    }

});