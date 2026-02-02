async function sendMessage() {
  const input = document.getElementById("input");
  const chat = document.getElementById("chat");

  const userMessage = input.value;
  if (!userMessage) return;

  chat.innerHTML += `<p><b>User:</b> ${userMessage}</p>`;
  input.value = "";

  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message: userMessage })
  });

  const data = await response.json();
  chat.innerHTML += `<p><b>AI:</b> ${data.reply}</p>`;
}
