// hecho por Matías Schendel

function calcularCosto() {
  var ingreso = parseFloat(document.getElementById("ingresoPersona").value);
  var personas = parseFloat(document.getElementById("cantidadPersonas").value);
  var resultado = document.getElementById("resultadoCosto");

  if (isNaN(ingreso) || isNaN(personas) || ingreso <= 0 || personas <= 0) {
    resultado.innerHTML = "Por favor, escriba un ingreso y una cantidad de personas mayores a 0.";
    return;
  }

  var costoMensual = ingreso * personas;
  var costoAnual = costoMensual * 12;
  
  /* toLocaleString es para que los numeros que sean muy grandes se les agrege puntuacion automaticamente :P */
  resultado.innerHTML = "<p>Costo mensual: <span>$" + costoMensual.toLocaleString("es-AR") + "</span></p>" + "<p>Costo anual: <span>$" + costoAnual.toLocaleString("es-AR") + "</span></p>";
}

function limpiarCosto() {
  document.getElementById("ingresoPersona").value = "";
  document.getElementById("cantidadPersonas").value = "";
  document.getElementById("resultadoCosto").innerHTML = "";
}
