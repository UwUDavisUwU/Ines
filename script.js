// =========================
// HISTORIA
// =========================

let escena = 0;

let historia = [

"Hay personas que llegan a nuestra vida de formas inesperadas...",

"Y sin darnos cuenta comienzan a formar parte de nuestros mejores recuerdos...",

"Hoy quería hacer una pequeña pausa para celebrar a una persona muy especial...",

"Porque hoy cumple años una gran amiga...",

"Y esa amiga eres tú ❤️",

"Gracias por tu amistad.",

"Gracias por cada conversación.",

"Gracias por cada momento compartido.",

"Espero que este nuevo año de vida esté lleno de alegrías.",

"Que nunca te falten razones para sonreír.",

"Que cada meta que tengas se convierta en realidad.",

"Y que siempre encuentres personas que valoren lo increíble que eres.",

"🌸 Feliz Cumpleaños 🌸",

"Espero que este pequeño detalle te saque una sonrisa 😊"

];
// =========================
// ESCRITURA
// =========================

function escribirTexto(texto){

    let elemento = document.getElementById("texto");

    elemento.classList.remove("fade");

    void elemento.offsetWidth;

    elemento.classList.add("fade");

    elemento.innerHTML = "";

    let i = 0;

    let intervalo = setInterval(() => {

        elemento.innerHTML += texto.charAt(i);

        i++;

        if(i >= texto.length){

            clearInterval(intervalo);

        }

    },40);

}

// =========================
// BOTÓN
// =========================

function siguienteEscena(){

    let musica = document.getElementById("musica");

    if(escena === 0){

        musica.play().catch(() => {
            console.log("Música bloqueada.");
        });

    }

    escribirTexto(historia[escena]);

    escena++;

    if(escena >= historia.length){

        document.getElementById("boton").innerHTML =
        "💌 Abrir Carta";

        document.getElementById("boton").onclick =
        abrirCarta;

    }

}

// =========================
// CARTA
// =========================

function abrirCarta(){

    let carta = document.getElementById("carta");

    carta.style.display = "block";

    carta.innerHTML =

    "<h2>🎂 ¡Feliz Cumpleaños! 🎂</h2>" +

    "<p>Hoy quería desearte un día lleno de felicidad.</p>" +

    "<p>Gracias por ser una gran amiga y por todos los momentos compartidos.</p>" +

    "<p>Espero que este nuevo año de vida esté lleno de aventuras, metas cumplidas y personas que te hagan sonreír.</p>" +

    "<p>No podía dejar pasar este día sin preparar una pequeña sorpresa especialmente para ti.</p>" +

    "<p>¡Disfruta muchísimo tu cumpleaños!</p>" +

    "<p>🎉 Con mucho cariño, Davis 🎉</p>";

}

// =========================
// ESTRELLAS
// =========================

function crearEstrella(){

    let contenedor = document.getElementById("estrellas");

    let estrella = document.createElement("div");

    estrella.classList.add("estrella");

    estrella.style.left =
        Math.random() * window.innerWidth + "px";

    estrella.style.top =
        Math.random() * 200 + "px";

    contenedor.appendChild(estrella);

    setTimeout(() => {

        estrella.remove();

    },4000);

}

setInterval(crearEstrella,1000);

// =========================
// INICIO
// =========================

window.onload = function(){

    escribirTexto(
        "✨ Bienvenida a una historia especial, Ines ✨"
    );

};

function crearEstrellasFijas(){

    for(let i = 0; i < 60; i++){

        let estrella = document.createElement("div");

        estrella.classList.add("estrella-brillo");

        estrella.style.left =
            Math.random() * window.innerWidth + "px";

        estrella.style.top =
            Math.random() * window.innerHeight + "px";

        estrella.style.animationDelay =
            Math.random() * 3 + "s";

        document.body.appendChild(estrella);

    }

}

crearEstrellasFijas();

function crearParticula(){

    let particula = document.createElement("div");

    particula.classList.add("particula");

    particula.innerHTML = "✨";

    particula.style.left =
        Math.random() * window.innerWidth + "px";

    particula.style.top =
        window.innerHeight + "px";

    particula.style.fontSize =
        (Math.random()*10 + 10) + "px";

    document.body.appendChild(particula);

    setTimeout(() => {

        particula.remove();

    },5000);

}

setInterval(crearParticula,800);