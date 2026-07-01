function calcularFactorial(numero) {
  if (numero < 0) {
    return "El factorial no está definido para números negativos.";
  }

  let resultado = 1;
  for (let i = 1; i <= numero; i++) {
    resultado *= i;
  }
  return resultado;
}

function procesarFactorial() {
  const input = document.getElementById("numeroInput").value;
  const contenedorResultado = document.getElementById("resultado");

  if (input === "") {
    contenedorResultado.innerHTML = "Por favor, ingresa un número.";
    contenedorResultado.style.color = "red";
    return;
  }

  const numero = parseInt(input);
  const factorial = calcularFactorial(numero);

  if (typeof factorial === "string") {
    contenedorResultado.style.color = "red";
    contenedorResultado.innerHTML = factorial;
  } else {
    contenedorResultado.style.color = "green";
    contenedorResultado.innerHTML = `El factorial de ${numero} es: ${factorial}`;
  }
}
