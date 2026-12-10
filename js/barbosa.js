// hecho por Dariana Barbosa
function enviarConsulta() {
  var nombre = document.getElementById("nombre").value;
  var email = document.getElementById("email").value;
  var consulta = document.getElementById("consulta").value;

  if (nombre === "" || email === "" || consulta === "") {
    alert("Por favor, completa todos los campos correctamente");
    return;
  }

  alert("Su consulta fue enviada con éxito");

  document.getElementById("nombre").value = "";
  document.getElementById("email").value = "";
  document.getElementById("consulta").value = "";
}


// galeria hecha con claude expolicada por claude

// para controlar un carrusel de imágenes y un menú de navegación. Primero getElementsByClassName busca los elementos que tienen las clases slide y dot, y getElementById busca elementos por su identificador, como slider. La variable currentIndex guarda la posición de la imagen actual, comenzando en 0, y autoPlayInterval guarda el temporizador. La función showSlide(index) determina qué imagen mostrar y utiliza if, else if y else para comprobar si debe avanzar, retroceder o volver al principio cuando llega al final. Los ciclos for recorren las imágenes y los puntos indicadores, mientras que classList.add('active') activa el elemento seleccionado y classList.remove('active') desactiva los demás. Las funciones nextSlide() y prevSlide() permiten pasar a la siguiente imagen o regresar a la anterior. startAutoPlay() utiliza setInterval() para cambiar automáticamente las imágenes cada 4000 milisegundos, es decir, 4 segundos, y resetAutoPlay() utiliza clearInterval() para detener y reiniciar ese temporizador cuando el usuario interactúa. addEventListener('click') detecta los clics dentro del carrusel y e.target identifica dónde se hizo clic; contains() comprueba si se seleccionó un elemento dentro de los botones, mientras que classList.contains('dot') verifica si se presionó un punto indicador. getAttribute('data-index') obtiene la posición de ese punto y parseInt() convierte ese valor en un número para mostrar la imagen correspondiente. La instrucción startAutoPlay() inicia el carrusel automático. Finalmente, menuToggle identifica el botón del menú y menuNav identifica el menú de navegación; cuando se hace clic en el botón, classList.toggle('open') agrega o quita la clase open para abrirlo o cerrarlo, y setAttribute('aria-expanded', abierto) actualiza un atributo de accesibilidad que indica si el menú está desplegado.

// galeria
var slides = document.getElementsByClassName('slide');
var dots = document.getElementsByClassName('dot');
var slider = document.getElementById('slider');

var currentIndex = 0;
var autoPlayInterval;

function showSlide(index) {
  if (index >= slides.length) {
    currentIndex = 0;
  } else if (index < 0) {
    currentIndex = slides.length - 1;
  } else {
    currentIndex = index;
  }

  for (var i = 0; i < slides.length; i++) {
    if (i === currentIndex) {
      slides[i].classList.add('active');
    } else {
      slides[i].classList.remove('active');
    }
  }

  for (var j = 0; j < dots.length; j++) {
    if (j === currentIndex) {
      dots[j].classList.add('active');
    } else {
      dots[j].classList.remove('active');
    }
  }
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlide() {
  showSlide(currentIndex - 1);
}

function startAutoPlay() {
  autoPlayInterval = setInterval(nextSlide, 4000);
}

function resetAutoPlay() {
  clearInterval(autoPlayInterval);
  startAutoPlay();
}

if (slider) {
  slider.addEventListener('click', function(e) {
    var prevBtn = document.getElementById('prevBtn');
    var nextBtn = document.getElementById('nextBtn');

    if (e.target === prevBtn || prevBtn.contains(e.target)) {
      prevSlide();
      resetAutoPlay();
    } else if (e.target === nextBtn || nextBtn.contains(e.target)) {
      nextSlide();
      resetAutoPlay();
    } else if (e.target.classList.contains('dot')) {
      var index = parseInt(e.target.getAttribute('data-index'));
      showSlide(index);
      resetAutoPlay();
    } else {
      nextSlide();
      resetAutoPlay();
    }
  });

  startAutoPlay();
}


// menu
var menuToggle = document.getElementById('menuToggle');
var menuNav = document.getElementById('menuNav');

if (menuToggle && menuNav) {
  menuToggle.addEventListener('click', function () {
    var abierto = menuNav.classList.toggle('open');
    menuToggle.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', abierto);
  });
}
