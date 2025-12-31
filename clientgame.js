const status = document.getElementById("status");
const ws = new WebSocket("ws://localhost:8080");

ws.onopen = () => {
  status.textContent = "Подключено. Сделай ход.";
};

ws.onmessage = e => {
  const data = JSON.parse(e.data);

  if (data.type === "result") {
    let text = `Ты: ${icon(data.you)} | Враг: ${icon(data.enemy)}\n`;

    if (data.result === "win") text += "✅ Ты победил!";
    if (data.result === "lose") text += "❌ Ты проиграл!";
    if (data.result === "draw") text += "➖ Ничья";

    status.textContent = text;
  }
};

function sendMove(move) {
  ws.send(JSON.stringify({ move }));
  status.textContent = "Ход отправлен…";
}

function icon(m) {
  return m === "rock" ? "🪨" : m === "scissors" ? "✂" : "📄";
}
