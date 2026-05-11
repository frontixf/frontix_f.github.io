function submitForm() {
  const name = document.getElementById('fname').value;
  const email = document.getElementById('femail').value;
  const phone = document.getElementById('fphone').value;
  const service = document.getElementById('fservice').value;
  const msg = document.getElementById('fmsg').value;

  if (!name || !phone || !msg) {
    alert("Iltimos, majburiy maydonlarni to'ldiring!");
    return;
  }

  const text =
    "🆕 Yangi zakaz!\n\n" +
    "👤 Ism: " + name + "\n" +
    "📧 Email: " + email + "\n" +
    "📞 Telefon: " + phone + "\n" +
    "🛠 Xizmat: " + service + "\n" +
    "💬 Xabar: " + msg;

  const bot1_token = "8579069304:AAECdT3XiZiMQj7xrOR5pfqw1lN_39-_VoI";
  const bot2_token = "8626881954:AAGgeLcqPcWZ7I7FtiZ754k5-Sr-G7KsdKo";
  const bot1_chat_id = "7158130495";
  const bot2_chat_id = "8245962324"; 

  async function sendToBot(token, chat_id) {
    const res = await fetch("https://api.telegram.org/bot" + token + "/sendMessage", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat_id, text: text })
    });
    return await res.json();
  }

  Promise.all([
    sendToBot(bot1_token, bot1_chat_id),
    sendToBot(bot2_token, bot2_chat_id)
  ])
    .then(([data1, data2]) => {
      if (data1.ok || data2.ok) {
        document.getElementById("form-success").style.display = "block";
      } else {
        alert("Xatolik: " + (data1.description || data2.description));
      }
    })
    .catch(err => {
      alert("Xatolik yuz berdi");
      console.log(err);
    });
}