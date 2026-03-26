const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = form.name.value;

  const formData = {
    name: name,
    email: form.email.value,
    message: form.message.value
  };

  try {
    const btn = form.querySelector("button");
    btn.innerText = "Sending...";
    btn.disabled = true;

    // Formspree
    await fetch("https://formspree.io/f/mpqozgjz", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    // Backend
    await fetch("http://127.0.0.1:5000/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    alert(`Thank you for submitting the form, ${name}. You will be contacted soon.`);
    form.reset();

  } catch (err) {
    alert("Error sending message");
  }
});