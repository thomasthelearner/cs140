document.getElementById("askForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const bread = document.getElementById("bread").value;
  const userMessage = document.getElementById("message").value;

  if (!name || !email || !userMessage) {
    alert("Please fill in all required fields.");
    return;
  }

  const formData = {
    name: name,
    email: email,
    bread: bread,
    message: userMessage,
  };

  console.log(formData);
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "form.json", true);
  xhr.setRequestHeader("Content-Type", "application/json;charset=UTF-8");
  xhr.onreadystatechange = function () {
    if (xhr.readyState === 4 && xhr.status === 200) {
      result = document.getElementById("message");
      const response = JSON.parse(xhr.responseText);
      result.textContent = response.message;
      const form = document.getElementById("askForm");
      form.reset();
    } else if (xhr.readyState === 4) {
      alert("Error submitting form.");
    }
  };
  xhr.send(JSON.stringify(formData));
  alert(`Success: ${name}, your form has been submitted.`);
});
