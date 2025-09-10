
const formulario = document.getElementById("formulario-multiplicar");

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const num1 = Number(numero1Input.value);
    const num2 = Number(numero2Input.value);


    const resultado = num1 * num2;

    console.log(`El resultado de la multiplicación es: ${resultado}`);
    
});