document.getElementById("formCopa").addEventListener("submit", function(event) {

  event.preventDefault();

  const nome = document.getElementById("nome").value;

  const selecao = document.getElementById("selecao").value;

  alert(
    `✅ Formulário enviado!\n\nNome: ${nome}\nSeleção Campeã: ${selecao}`
  );

});