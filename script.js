document.addEventListener("DOMContentLoaded", function() {
  const cpf = document.getElementById("cpf");
  const telefone = document.getElementById("telefone");
  const cep = document.getElementById("cep");

  function aplicarMascara(input, padrao) {
    input.addEventListener("input", () => {
      let valor = input.value.replace(/\D/g, "");
      let novoValor = "";
      let i = 0;
      for (let c of padrao) {
        if (c === "#") {
          if (valor[i]) novoValor += valor[i++];
          else break;
        } else {
          novoValor += c;
        }
      }
      input.value = novoValor;
    });
  }

  aplicarMascara(cpf, "###.###.###-##");
  aplicarMascara(telefone, "(##) #####-####");
  aplicarMascara(cep, "#####-###");
});
