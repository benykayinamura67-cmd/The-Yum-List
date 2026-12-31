
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("visitorName").value.trim();
  const email = document.getElementById("visitorEmail").value.trim();
  const subject = document.getElementById("visitorSubject").value;
  const message = document.getElementById("visitorMessage").value.trim();

  const whatsappMessage =
    "NEW ENQUIRY — THE YUM LIST\n\n" +
    "Name: " + name + "\n" +
    "Email: " + email + "\n" +
    "Enquiry: " + subject + "\n\n" +
    "Message:\n" + message;

  const whatsappURL =
    "https://wa.me/250795571520?text=" +
    encodeURIComponent(whatsappMessage);

  window.open(whatsappURL, "_blank");
});
