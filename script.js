// Função principal que valida o número digitado
function validarNumero() {
  // Captura o valor digitado no campo de entrada
  let numero = document.getElementById("numero").value;
  // Captura o elemento onde será exibida a mensagem
  let mensagem = document.getElementById("mensagem");

  // Verifica se o campo está vazio
  if (numero === "") {
    mensagem.textContent = "Por favor, insira um número.";
    mensagem.style.color = "red"; // Mensagem em vermelho
  } else {
    // Converte o valor digitado para número inteiro
    numero = parseInt(numero);

    // Verifica se o número é maior que 10
    if (numero > 10) {
      mensagem.textContent = "O número é maior que 10.";
      mensagem.style.color = "green"; // Mensagem em verde
    }
    // Verifica se o número é maior que 5 e menor ou igual a 10
    else if (numero > 5) {
      mensagem.textContent = "O número é maior que 5, mas menor ou igual a 10.";
      mensagem.style.color = "orange"; // Mensagem em laranja
    }
    // Caso o número seja menor ou igual a 5
    else {
      mensagem.textContent = "O número é 5 ou menor.";
      mensagem.style.color = "blue"; // Mensagem em azul
    }
  }
}