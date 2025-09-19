const form = document.getElementById('enrollForm');
const successMsg = document.getElementById('successMsg');

form.addEventListener('submit', function(e) {
  e.preventDefault(); // stop auto reload

  const name = form.name.value;
  const email = form.email.value;
  const phone = form.phone.value;

  if (name && email && phone) {
    successMsg.textContent = `✅ Thank you ${name}, your enrollment for Java Full Stack is successful!`;
    successMsg.style.color = 'green';
    form.reset();

    // Animate success message
    successMsg.style.opacity = 0;
    setTimeout(() => {
      successMsg.style.transition = "opacity 1s";
      successMsg.style.opacity = 1;
    }, 100);
  } else {
    successMsg.textContent = "⚠️ Please fill all fields!";
    successMsg.style.color = 'red';
  }

  // Actually send data to Formspree
  fetch(form.action, {
    method: "POST",
    body: new FormData(form),
    headers: { 'Accept': 'application/json' }
  });
});
