const colorInput = document.getElementById("colorInput");
const textInput = document.getElementById("textInput");
const bgBtn = document.getElementById("bgBtn");
const textBtn = document.getElementById("textBtn");
const myDiv = document.getElementById("myDiv");

bgBtn.addEventListener("click", () => {
  const color = colorInput.value.trim();
  myDiv.style.backgroundColor = color;

  // Check if browser accepted the color
  const isValid = myDiv.style.backgroundColor !== "";

  if (!isValid) {
    alert("Invalid color name!");
    myDiv.style.backgroundColor = "lightgray"; // Reset to default
  }
});

textBtn.addEventListener("click", () => {
  const text = textInput.value.trim();
  if (text === "") {
    alert("Please enter some text!");
  } else {
    myDiv.textContent = text;
  }
});
