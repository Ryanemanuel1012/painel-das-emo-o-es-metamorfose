const form = document.getElementById("humor-form");
const inputHumor = document.getElementById("humor");
const humorRegistrado = document.getElementById("humor-registrado");
const btnMensagem = document.getElementById("mensagem-btn");
const mensagemDiv = document.getElementById("mensagem-motivacional");
const imagemDiv = document.getElementById("imagem-humor");

const dadosHumor = {
  feliz: {
    mensagens: [
      "Mesmo em tempos sombrios, há lampejos de luz.",
      "O brilho no seu rosto denuncia que algo belo está crescendo.",
      "Cuidado: a felicidade também é mutação."
    ],
    imagem: "https://media.tenor.com/LuHR3CQcFBkAAAAi/happy.gif"
  },
  triste: {
    mensagens: [
      "Sua dor é a casca que está prestes a cair.",
      "Até uma alma pesada continua se movendo.",
      "Da tristeza nascem metamorfoses profundas."
    ],
    imagem: "https://media1.tenor.com/m/9vNe_M3QwZkAAAAC/playing-alone-lilo-and-stitch.gif"
  },
  ansioso: {
    mensagens: [
      "A transformação acontece um segundo por vez.",
      "Respire. O tempo não corre contra você.",
      "Seus pensamentos são asas ainda aprendendo a voar."
    ],
    imagem: "https://media.tenor.com/22RY6TlzSH0AAAAi/sad-scared.gif"
  },
  irritado: {
    mensagens: [
      "A fúria é um fogo que pode forjar algo novo.",
      "Quando o corpo grita, é porque algo em você quer mudar.",
      "Respire antes de se desfazer do que ama."
    ],
    imagem: "https://media.tenor.com/7BJvQAkJQe4AAAAm/baka-mad.webp"
  }
};

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const humor = inputHumor.value.toLowerCase().trim();

  localStorage.setItem("humor", humor);
  humorRegistrado.textContent = `Transformação registrada: ${humor}`;
  mensagemDiv.textContent = "";
  imagemDiv.innerHTML = "";
  inputHumor.value = "";
});

btnMensagem.addEventListener("click", function () {
  const humor = localStorage.getItem("humor");

  if (!humor) {
    mensagemDiv.textContent = "Antes de saber o que vem… diga como está.";
    return;
  }

  const info = dadosHumor[humor];

  document.body.classList.add("metamorfose");
  setTimeout(() => document.body.classList.remove("metamorfose"), 2000);

  if (info) {
    const mensagens = info.mensagens;
    const mensagemAleatoria = mensagens[Math.floor(Math.random() * mensagens.length)];
    mensagemDiv.textContent = mensagemAleatoria;

    imagemDiv.innerHTML = `<img src="${info.imagem}" alt="Imagem para humor ${humor}">`;
  } else {
    mensagemDiv.textContent = "Algumas metamorfoses não são nomeadas.";
    imagemDiv.innerHTML = `<img src="https://i.imgur.com/1v3NRCY.png" alt="Humor desconhecido">`;
  }
});
