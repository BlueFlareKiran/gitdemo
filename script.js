function loadMsg() {
  fetch('message.txt')
    .then(response => response.text())
    .then(data => {
      document.getElementById("demo").innerText = data;
    });
}