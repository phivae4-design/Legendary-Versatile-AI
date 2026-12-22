
const chat = document.getElementById("chat");
const input = document.getElementById("question");

function ask(question) {
  input.value = question;
  input.focus();
}

function send(event) {
  event.preventDefault();

  const question = input.value.trim();
  if (!question) return;

  const userMessage = document.createElement("div");
  userMessage.className = "message user";
  userMessage.textContent = question;
  chat.appendChild(userMessage);

  const aiMessage = document.createElement("div");
  aiMessage.className = "message ai";
  aiMessage.textContent =
    "Hello! I am Legendary Versatile AI. Your question has been received. Connect an AI service to activate intelligent responses.";
  chat.appendChild(aiMessage);

  input.value = "";
  window.scrollTo(0, document.body.scrollHeight);
}
