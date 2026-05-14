function calcularPromedio(){

    // OBTENER NOTAS

    let n1 = parseFloat(document.getElementById("n1").value);
    let n2 = parseFloat(document.getElementById("n2").value);
    let n3 = parseFloat(document.getElementById("n3").value);
    let n4 = parseFloat(document.getElementById("n4").value);
    let n5 = parseFloat(document.getElementById("n5").value);

    // VALIDAR CAMPOS

    if(
        isNaN(n1) ||
        isNaN(n2) ||
        isNaN(n3) ||
        isNaN(n4) ||
        isNaN(n5)
    ){

        alert("Ingrese las 5 notas");
        return;
    }

    // CALCULAR PROMEDIO

    let promedio = (n1 + n2 + n3 + n4 + n5) / 5;

    // ESTADO

    let estado = "";
    let clase = "";

    if(promedio >= 18 && promedio <= 20){

        estado = "Excelente";
        clase = "excelente";
    }

    else if(promedio >= 14){

        estado = "Bueno";
        clase = "bueno";
    }

    else if(promedio >= 11){

        estado = "Regular";
        clase = "regular";
    }

    else{

        estado = "Malo";
        clase = "malo";
    }

    // MOSTRAR RESULTADO

    document.getElementById("resultado").style.display = "block";

    document.getElementById("promedio").innerHTML =
    "<strong>Promedio:</strong> " + promedio.toFixed(2);

    document.getElementById("estado").innerHTML =
    "Estado: " + estado;

    document.getElementById("estado").className =
    "estado " + clase;
}