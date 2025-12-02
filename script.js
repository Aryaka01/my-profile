document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();

    let name = document.getElementById("name").value;

    document.getElementById("formResponse").innerText =
        "Thank you " + name + "! Your message has been received.";
});
