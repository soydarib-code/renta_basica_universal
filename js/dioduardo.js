// Hecho por Manuel Di Oduardo

if (document.getElementById("saludo-inicio")) {
    saludar();
}

function saludar() {
    var nom = prompt("¡Hola! ¿Cómo te llamás?");
    
    if (nom === "Manuel" ) {
        alert("Mira, te llamas igual que mi creador!");
    } else {
        alert("Hola, " + nom + " Bienvenido/a a las normativas");
    }
}

var cont = 0;

function irInfoleg() {
    var rta = confirm("Estás por ingresar a la normativa oficial de InfoLeg. ¿Quieres seguir?");
    
    if (rta === true) {
        cont = cont + 1;
        document.getElementById("textoContador").innerHTML = "Normas consultadas: " + cont;
    } else {
        alert("Nos quedamos")
    }
}