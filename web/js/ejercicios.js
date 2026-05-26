// ==========================================
//  MatemáticasFácil - Lógica de Ejercicios
//  Archivo: ejercicios.js
// ==========================================

// === BASE DE PREGUNTAS ===
// Cada pregunta tiene: texto, opciones, respuesta correcta (índice 0-3), tema
var todasLasPreguntas = [

  // ----- ÁLGEBRA -----
  {
    tema: "algebra",
    temaTexto: "🔣 Álgebra",
    texto: "Si x + 7 = 15, ¿cuánto vale x?",
    opciones: ["x = 6", "x = 8", "x = 22", "x = 10"],
    correcta: 1
  },
  {
    tema: "algebra",
    temaTexto: "🔣 Álgebra",
    texto: "Resuelve: 3x = 21",
    opciones: ["x = 63", "x = 18", "x = 7", "x = 24"],
    correcta: 2
  },
  {
    tema: "algebra",
    temaTexto: "🔣 Álgebra",
    texto: "Si 2x - 4 = 10, ¿cuánto vale x?",
    opciones: ["x = 3", "x = 5", "x = 7", "x = 9"],
    correcta: 2
  },
  {
    tema: "algebra",
    temaTexto: "🔣 Álgebra",
    texto: "¿Cuál es el valor de x en: x/4 = 3?",
    opciones: ["x = 7", "x = 12", "x = 0.75", "x = 1"],
    correcta: 1
  },
  {
    tema: "algebra",
    temaTexto: "🔣 Álgebra",
    texto: "Si 5x + 2 = 27, entonces x vale:",
    opciones: ["x = 4", "x = 5", "x = 6", "x = 3"],
    correcta: 1
  },

  // ----- FRACCIONES -----
  {
    tema: "fracciones",
    temaTexto: "🍕 Fracciones",
    texto: "¿Cuánto es 1/2 + 1/4?",
    opciones: ["2/6", "3/4", "1/6", "2/4"],
    correcta: 1
  },
  {
    tema: "fracciones",
    temaTexto: "🍕 Fracciones",
    texto: "¿Cuánto es 3/5 + 1/5?",
    opciones: ["4/10", "3/25", "4/5", "2/5"],
    correcta: 2
  },
  {
    tema: "fracciones",
    temaTexto: "🍕 Fracciones",
    texto: "¿Cuánto es 2/3 × 3/4?",
    opciones: ["5/7", "6/12 = 1/2", "2/4", "5/12"],
    correcta: 1
  },
  {
    tema: "fracciones",
    temaTexto: "🍕 Fracciones",
    texto: "¿Cuál fracción es equivalente a 2/4?",
    opciones: ["1/3", "3/4", "1/2", "4/8 y 1/2 son iguales, elige la más simple: 1/2"],
    correcta: 2
  },
  {
    tema: "fracciones",
    temaTexto: "🍕 Fracciones",
    texto: "¿Cuánto es 5/6 - 1/6?",
    opciones: ["4/6", "6/6", "4/12", "5/36"],
    correcta: 0
  },

  // ----- GEOMETRÍA -----
  {
    tema: "geometria",
    temaTexto: "📐 Geometría",
    texto: "¿Cuál es el área de un cuadrado con lado de 5 cm?",
    opciones: ["20 cm²", "10 cm²", "25 cm²", "15 cm²"],
    correcta: 2
  },
  {
    tema: "geometria",
    temaTexto: "📐 Geometría",
    texto: "Un rectángulo mide 8 cm de base y 3 cm de altura. ¿Cuál es su área?",
    opciones: ["22 cm²", "24 cm²", "11 cm²", "16 cm²"],
    correcta: 1
  },
  {
    tema: "geometria",
    temaTexto: "📐 Geometría",
    texto: "¿Cuánto mide el perímetro de un triángulo con lados de 3, 4 y 5 cm?",
    opciones: ["12 cm", "60 cm", "10 cm", "14 cm"],
    correcta: 0
  },
  {
    tema: "geometria",
    temaTexto: "📐 Geometría",
    texto: "La fórmula del área del círculo es:",
    opciones: ["2πr", "πr²", "πd", "2πr²"],
    correcta: 1
  },
  {
    tema: "geometria",
    temaTexto: "📐 Geometría",
    texto: "¿Cuál es el área de un triángulo con base 10 cm y altura 6 cm?",
    opciones: ["60 cm²", "16 cm²", "30 cm²", "20 cm²"],
    correcta: 2
  },

  // ----- POTENCIAS -----
  {
    tema: "potencias",
    temaTexto: "⚡ Potencias",
    texto: "¿Cuánto es 2³?",
    opciones: ["6", "9", "8", "12"],
    correcta: 2
  },
  {
    tema: "potencias",
    temaTexto: "⚡ Potencias",
    texto: "¿Cuánto es √144?",
    opciones: ["11", "13", "14", "12"],
    correcta: 3
  },
  {
    tema: "potencias",
    temaTexto: "⚡ Potencias",
    texto: "¿Cuánto es 5²?",
    opciones: ["10", "25", "15", "30"],
    correcta: 1
  },
  {
    tema: "potencias",
    temaTexto: "⚡ Potencias",
    texto: "Si 3ⁿ = 27, ¿cuánto vale n?",
    opciones: ["2", "4", "3", "9"],
    correcta: 2
  },
  {
    tema: "potencias",
    temaTexto: "⚡ Potencias",
    texto: "¿Cuánto es 10⁰ (cualquier número elevado a cero)?",
    opciones: ["10", "0", "100", "1"],
    correcta: 3
  }
];

// === VARIABLES DEL JUEGO ===
var preguntaActual = 0;
var puntaje = 0;
var numCorrectas = 0;
var numIncorrectas = 0;
var preguntasDelQuiz = [];
var respondida = false;
var temaFiltro = "todos";

// === INICIALIZAR EL QUIZ ===
function iniciarQuiz() {
  preguntaActual = 0;
  puntaje = 0;
  numCorrectas = 0;
  numIncorrectas = 0;
  respondida = false;

  // Filtrar por tema si es necesario
  var pool = temaFiltro === "todos"
    ? todasLasPreguntas
    : todasLasPreguntas.filter(function (p) { return p.tema === temaFiltro; });

  // Mezclar y tomar 10 preguntas (o menos si hay menos)
  preguntasDelQuiz = mezclarArreglo(pool).slice(0, Math.min(10, pool.length));

  // Mostrar la primera pregunta
  document.getElementById("pantalla-resultado").classList.add("oculto");
  document.getElementById("pregunta-contenedor").classList.remove("oculto");
  mostrarPregunta();
  actualizarMarcador();
}

// === MOSTRAR PREGUNTA ACTUAL ===
function mostrarPregunta() {
  respondida = false;
  var pregunta = preguntasDelQuiz[preguntaActual];

  document.getElementById("pregunta-num").textContent =
    "Pregunta " + (preguntaActual + 1) + " de " + preguntasDelQuiz.length;
  document.getElementById("pregunta-tema").textContent = pregunta.temaTexto;
  document.getElementById("pregunta-texto").textContent = pregunta.texto;
  document.getElementById("resultado-mensaje").classList.add("oculto");
  document.getElementById("btn-siguiente").classList.add("oculto");

  // Generar botones de opciones
  var grid = document.getElementById("opciones-grid");
  grid.innerHTML = "";
  pregunta.opciones.forEach(function (opcion, indice) {
    var btn = document.createElement("button");
    btn.className = "opcion-btn";
    btn.textContent = opcion;
    btn.onclick = function () { seleccionarOpcion(indice, btn); };
    grid.appendChild(btn);
  });
}

// === CUANDO EL ESTUDIANTE ELIGE UNA OPCIÓN ===
function seleccionarOpcion(indice, boton) {
  if (respondida) return; // Evita que hagan clic dos veces
  respondida = true;

  var pregunta = preguntasDelQuiz[preguntaActual];
  var mensaje = document.getElementById("resultado-mensaje");
  var botones = document.querySelectorAll(".opcion-btn");

  // Deshabilitar todos los botones
  botones.forEach(function (btn) { btn.disabled = true; });

  if (indice === pregunta.correcta) {
    // ¡CORRECTO!
    boton.classList.add("correcta");
    puntaje += 10;
    numCorrectas++;
    mensaje.className = "resultado-mensaje correcto";
    mensaje.textContent = "✅ ¡Correcto! +10 puntos";
  } else {
    // INCORRECTO
    boton.classList.add("incorrecta");
    botones[pregunta.correcta].classList.add("correcta");
    numIncorrectas++;
    mensaje.className = "resultado-mensaje incorrecto";
    mensaje.textContent = "❌ Incorrecto. La respuesta correcta era: " + pregunta.opciones[pregunta.correcta];
  }

  mensaje.classList.remove("oculto");
  document.getElementById("btn-siguiente").classList.remove("oculto");
  actualizarMarcador();
}

// === SIGUIENTE PREGUNTA ===
function siguientePregunta() {
  preguntaActual++;
  if (preguntaActual < preguntasDelQuiz.length) {
    mostrarPregunta();
  } else {
    mostrarResultados();
  }
}

// === MOSTRAR PANTALLA FINAL DE RESULTADOS ===
function mostrarResultados() {
  document.getElementById("pregunta-contenedor").classList.add("oculto");
  var pantalla = document.getElementById("pantalla-resultado");
  pantalla.classList.remove("oculto");

  document.getElementById("final-correctas").textContent = numCorrectas;
  document.getElementById("final-incorrectas").textContent = numIncorrectas;
  document.getElementById("final-puntaje").textContent = puntaje;

  var porcentaje = Math.round((numCorrectas / preguntasDelQuiz.length) * 100);
  var emoji = document.getElementById("resultado-emoji");
  var titulo = document.getElementById("resultado-titulo");
  var desc = document.getElementById("resultado-descripcion");

  if (porcentaje === 100) {
    emoji.textContent = "🏆";
    titulo.textContent = "¡Perfecto! ¡Eres un crack!";
    desc.textContent = "Respondiste todo correctamente. ¡Eres increíble!";
  } else if (porcentaje >= 70) {
    emoji.textContent = "🌟";
    titulo.textContent = "¡Muy bien!";
    desc.textContent = "Sacaste " + porcentaje + "%. ¡Sigue practicando y lo vas a dominar!";
  } else if (porcentaje >= 50) {
    emoji.textContent = "💪";
    titulo.textContent = "¡Buen esfuerzo!";
    desc.textContent = "Sacaste " + porcentaje + "%. Revisa los temas y vuelve a intentarlo.";
  } else {
    emoji.textContent = "📚";
    titulo.textContent = "¡Échale ganas!";
    desc.textContent = "Sacaste " + porcentaje + "%. Estudia los temas y regresa. ¡Tú puedes!";
  }
}

// === REINICIAR EL QUIZ ===
function reiniciarQuiz() {
  iniciarQuiz();
}

// === CAMBIAR TEMA DEL FILTRO ===
function cambiarTema(tema) {
  temaFiltro = tema;

  // Actualizar botones del selector
  document.querySelectorAll(".btn-selector").forEach(function (btn) {
    btn.classList.remove("activo");
  });
  event.target.classList.add("activo");

  iniciarQuiz();
}

// === ACTUALIZAR EL MARCADOR EN PANTALLA ===
function actualizarMarcador() {
  document.getElementById("puntaje").textContent = puntaje;
  document.getElementById("correctas").textContent = numCorrectas;
  document.getElementById("incorrectas").textContent = numIncorrectas;
}

// === FUNCIÓN PARA MEZCLAR UN ARREGLO (aleatoriamente) ===
function mezclarArreglo(arreglo) {
  var copia = arreglo.slice(); // Copia para no modificar el original
  for (var i = copia.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var temp = copia[i];
    copia[i] = copia[j];
    copia[j] = temp;
  }
  return copia;
}

// === INICIAR AL CARGAR LA PÁGINA ===
window.addEventListener("load", function () {
  // Revisar si hay un tema en la URL (por ejemplo: ejercicios.html?tema=algebra)
  var params = new URLSearchParams(window.location.search);
  var temaUrl = params.get("tema");
  if (temaUrl) {
    temaFiltro = temaUrl;
    // Marcar el botón correcto como activo
    document.querySelectorAll(".btn-selector").forEach(function (btn) {
      btn.classList.remove("activo");
      if (btn.getAttribute("onclick") && btn.getAttribute("onclick").includes(temaUrl)) {
        btn.classList.add("activo");
      }
    });
  }
  iniciarQuiz();
});
