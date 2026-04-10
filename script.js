function comparar() {


    let valor1 = document.getElementById("num1").value;
    let valor2 = document.getElementById("num2").value;
    let valor3 = document.getElementById("num3").value;

   
    let num1 = Number(valor1);
    let num2 = Number(valor2);
    let num3 = Number(valor3);

    
    if (isNaN(num1) || isNaN(num2) || isNaN(num3) || valor1 === "" || valor2 === "" || valor3 === "") {
        document.getElementById("resultado").innerHTML = "Error: por favor ingresa tres numeros validos.";
        return;
    }

    
    if (num1 === num2 && num2 === num3) {
        document.getElementById("resultado").innerHTML = "Los tres numeros son iguales.";
        return;
    }


    let numeros = [num1, num2, num3];
    let mayorAMenor = [num1, num2, num3].sort(function(a, b) { return b - a; });
    let menorAMayor = [num1, num2, num3].sort(function(a, b) { return a - b; });

    // Mostramos los resultados
    document.getElementById("resultado").innerHTML =
        "De mayor a menor: " + mayorAMenor[0] + ", " + mayorAMenor[1] + ", " + mayorAMenor[2] + "<br>" +
        "De menor a mayor: " + menorAMayor[0] + ", " + menorAMayor[1] + ", " + menorAMayor[2];

}