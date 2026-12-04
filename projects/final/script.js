document.getElementById("askForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const name = document.getElementById("name").value;
  alert(
    "Thank you, " +
      name +
      "! We received your message and will get back to you soon.",
  );
  document.getElementById("askForm").reset();
});
