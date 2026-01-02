const contactForm = document.getElementById("contactForm");
const statusText = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Validation
  if (name === "" || email === "" || message === "") {
    statusText.textContent = "⚠️ Please fill in all fields.";
    statusText.style.color = "red";
    return;
  }

  // Email format check
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
  if (!email.match(emailPattern)) {
    statusText.textContent = "❌ Please enter a valid email address.";
    statusText.style.color = "red";
    return;
  }

  // Success message (temporary)
  statusText.textContent = "✅ Message sent successfully!";
  statusText.style.color = "green";

  // Clear form
  contactForm.reset();
});


document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const params = {
    name: document.getElementById("name").value,
    email: document.getElementById("email").value,
    message: document.getElementById("message").value
  };

  emailjs.send("service_9670iqq", "template_9f9ovev", params)
    .then(function(response) {
      document.getElementById("formStatus").innerText =
        "✅ Message sent successfully!";
      document.getElementById("formStatus").style.color = "green";
      document.getElementById("contactForm").reset();
    }, function(error) {
      document.getElementById("formStatus").innerText =
        "❌ Failed to send message. Try again.";
      document.getElementById("formStatus").style.color = "red";
    });
});


  const texts = [
    "Frontend Developer",
    "Web Developer",
    "JavaScript Enthusiast",
    "React Learner"
  ];

  let index = 0;
  const textElement = document.getElementById("changing-text");

  function changeText() {
    textElement.textContent = texts[index];
    index = (index + 1) % texts.length;
  }

  changeText(); // initial
  setInterval(changeText, 2000); // change every 2 seconds

const toggleBtn = document.getElementById("theme-toggle");
  const icon = toggleBtn.querySelector("i");

  // Load saved theme
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light");
    icon.classList.replace("fa-moon", "fa-sun");
  }

  toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");

    if (document.body.classList.contains("light")) {
      icon.classList.replace("fa-moon", "fa-sun");
      localStorage.setItem("theme", "light");
    } else {
      icon.classList.replace("fa-sun", "fa-moon");
      localStorage.setItem("theme", "dark");
    }
  });