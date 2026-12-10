// manu perez
function analizarTema() {
	var tema = document.getElementById("temaRBU").value;
	if (tema == "financiacion") {
		document.getElementById("resultadoTema").innerHTML = "La RBU necesita una financiación estable. Por eso, es importante analizar de dónde saldría el dinero y si se podrían mantener los pagos a largo plazo.";
	} else if (tema == "distribucion") {
		document.getElementById("resultadoTema").innerHTML = "Al ser universal, la RBU se entrega a todas las personas, sin importar sus ingresos. Esto genera el debate sobre si los recursos deberían concentrarse en quienes más los necesitan.";
	} else if (tema == "alternativas") {
		document.getElementById("resultadoTema").innerHTML = "Los recursos destinados a la RBU también podrían utilizarse para fortalecer la educación, la salud, la infraestructura y las oportunidades de empleo.";
	} else {
		document.getElementById("resultadoTema").innerHTML = "Primero tenés que seleccionar un tema para conocer su reflexión.";
	}
}

// manu perez
var tarjeta = document.querySelector(".tarjeta");

if (tarjeta) {
    tarjeta.addEventListener("click", function(evento) {
        if (evento.target.closest("iframe, button, a, input, select, textarea")) {
            return;
        }

        tarjeta.classList.toggle("girada");
    });
}