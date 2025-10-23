// ===============================
// FILTRO POR CATEGORIA
// ===============================

// Seleciona botões e cards
const botoes = document.querySelectorAll(".categoria");
const cards = document.querySelectorAll(".card");

botoes.forEach((botao) => {
  botao.addEventListener("click", () => {
    // Remove classe ativa de todos
    botoes.forEach((b) => b.classList.remove("ativa"));
    botao.classList.add("ativa");

    const categoriaSelecionada = botao.dataset.categoria;

    // Mostra ou esconde cards conforme categoria
    cards.forEach((card) => {
      const categoriaCard = card.dataset.categoria;

      if (categoriaSelecionada === "tudo" || categoriaCard === categoriaSelecionada) {
        card.style.display = "block";
        card.style.opacity = "1";
        card.style.transform = "scale(1)";
      } else {
        card.style.opacity = "0";
        card.style.transform = "scale(0.95)";
        setTimeout(() => (card.style.display = "none"), 200);
      }
    });
  });
});
