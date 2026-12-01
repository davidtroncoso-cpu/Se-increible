// 1. Datos de ejemplo. Más adelante vendrán de una base de datos.
const publicaciones = [
  {
    categoria: "Imagen corporal",
    texto: "Evito las fotos grupales porque siento que me veo peor que todos.",
    mensajes: ["A mí también me pasaba. En las fotos se ve la alegría, no los detalles."]
  },
  {
    categoria: "Trabajo o estudios",
    texto: "Siento que todos entienden más que yo y que pronto se van a dar cuenta.",
    mensajes: []
  },
  {
    categoria: "Amistades",
    texto: "Siempre soy yo quien escribe primero. Me pregunto si les importo.",
    mensajes: ["Algo que admiro de ti es que das el primer paso. Eso es valentía."]
  }
];

const muro = document.getElementById("muro");

// 2. Dibuja todas las notas en la pantalla
function dibujarMuro() {
  muro.innerHTML = ""; // limpia el muro

  publicaciones.forEach(function (pub, indice) {
    const nota = document.createElement("article");
    nota.className = "nota";

    // textContent evita que alguien meta código malicioso en su texto
    const categoria = document.createElement("div");
    categoria.className = "categoria";
    categoria.textContent = pub.categoria;

    const texto = document.createElement("p");
    texto.className = "texto";
    texto.textContent = pub.texto;

    const lista = document.createElement("ul");
    lista.className = "mensajes";
    pub.mensajes.forEach(function (m) {
      const li = document.createElement("li");
      li.textContent = m;
      lista.appendChild(li);
    });

    const campo = document.createElement("input");
    campo.placeholder = "Algo que admiro de ti es...";
    campo.setAttribute("aria-label", "Escribe un mensaje de apoyo");

    const acciones = document.createElement("div");
    acciones.className = "acciones";

    const botonApoyo = document.createElement("button");
    botonApoyo.textContent = "Dejar mensaje";
    botonApoyo.addEventListener("click", function () {
      const mensaje = campo.value.trim();
      if (mensaje === "") return;
      publicaciones[indice].mensajes.push(mensaje);
      dibujarMuro();
    });

    const botonReportar = document.createElement("button");
    botonReportar.className = "reportar";
    botonReportar.textContent = "Reportar";
    botonReportar.addEventListener("click", function () {
      alert("Gracias por avisar. Revisaremos esta publicación.");
    });

    acciones.append(botonApoyo, botonReportar);
    nota.append(categoria, texto, lista, campo, acciones);
    muro.appendChild(nota);
  });
}

// 3. Al presionar "Publicar", se agrega una nota nueva arriba
document.getElementById("botonPublicar").addEventListener("click", function () {
  const texto = document.getElementById("nuevoTexto").value.trim();
  const categoria = document.getElementById("nuevaCategoria").value;
  if (texto === "") return;

  publicaciones.unshift({ categoria: categoria, texto: texto, mensajes: [] });
  document.getElementById("nuevoTexto").value = "";
  dibujarMuro();
});

// 4. Dibuja el muro al cargar la página
dibujarMuro();

// 5. Cambia la textura del fondo según la hora (día o noche)
function aplicarTextura() {
  const hora = new Date().getHours();   // para probar, cambia por: const hora = 22;
  const momento = (hora >= 6 && hora < 19) ? "dia" : "noche";

  document.body.classList.remove("dia", "noche");
  document.body.classList.add(momento);
}

aplicarTextura();
setInterval(aplicarTextura, 10 * 60 * 1000); // revisa cada 10 minutos

// 6. Fondo liso mientras la persona escribe
document.addEventListener("focusin", function (e) {
  if (e.target.matches("textarea, input")) document.body.classList.add("escribiendo");
});
document.addEventListener("focusout", function () {
  document.body.classList.remove("escribiendo");
});
