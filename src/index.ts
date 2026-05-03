// Definición de tipos para el estado del juego
type EstadoJuego = "JUGANDO" | "GANADO" | "PERDIDO";

const palabras: string[] = ["TYPESCRIPT", "PROGRAMACION", "LINUX", "SANTIAGO", "MANJARO", "CANVAS"];
let palabraSecreta: string = palabras[Math.floor(Math.random() * palabras.length)]!;
let letrasAdivinadas: string[] = [];
let errores: number = 0;
const maxErrores: number = 6;
let estado: EstadoJuego = "JUGANDO";

// Elementos del DOM con tipado estricto
const displayPalabra = document.getElementById("palabra-display") as HTMLDivElement;
const displayLetras = document.getElementById("letras-usadas") as HTMLDivElement;
const mensajeDiv = document.getElementById("mensaje") as HTMLDivElement;
const canvas = document.getElementById("ahorcado") as HTMLCanvasElement;
const ctx = canvas.getContext("2d")!;

function actualizarDisplay(): void {
    // Creamos la línea de guiones bajos o letras
    const resultado = palabraSecreta
        .split("")
        .map(letra => (letrasAdivinadas.includes(letra) ? letra : "_"))
        .join(" ");
    
    displayPalabra.textContent = resultado;

    // Verificar si ganó
    if (!resultado.includes("_") && estado === "JUGANDO") {
        estado = "GANADO";
        mensajeDiv.textContent = "¡Felicidades, ganaste! 🏆";
        mensajeDiv.style.color = "#4caf50";
    }
}

function dibujarMuñeco(paso: number): void {
    ctx.strokeStyle = "#333";
    ctx.lineWidth = 3;
    ctx.beginPath();

    switch (paso) {
        case 1: // Base y poste
            ctx.moveTo(10, 240); ctx.lineTo(150, 240);
            ctx.moveTo(30, 240); ctx.lineTo(30, 20);
            ctx.lineTo(100, 20); ctx.lineTo(100, 50);
            break;
        case 2: // Cabeza
            ctx.arc(100, 70, 20, 0, Math.PI * 2);
            break;
        case 3: // Cuerpo
            ctx.moveTo(100, 90); ctx.lineTo(100, 160);
            break;
        case 4: // Brazo izquierdo
            ctx.moveTo(100, 110); ctx.lineTo(70, 140);
            break;
        case 5: // Brazo derecho
            ctx.moveTo(100, 110); ctx.lineTo(130, 140);
            break;
        case 6: // Piernas
            ctx.moveTo(100, 160); ctx.lineTo(70, 200);
            ctx.moveTo(100, 160); ctx.lineTo(130, 200);
            break;
    }
    ctx.stroke();
}

// Escuchar eventos de teclado
window.addEventListener("keydown", (event: KeyboardEvent) => {
    if (estado !== "JUGANDO") return;

    const letra = event.key.toUpperCase();

    // Validar que sea una letra de la A a la Z
    if (!/^[A-ZÑ]$/.test(letra)) return;

    if (letrasAdivinadas.includes(letra)) return; // Ya se usó

    letrasAdivinadas.push(letra);
    displayLetras.textContent = `Letras: ${letrasAdivinadas.join(", ")}`;

    if (palabraSecreta.includes(letra)) {
        actualizarDisplay();
    } else {
        errores++;
        dibujarMuñeco(errores);
        if (errores >= maxErrores) {
            estado = "PERDIDO";
            mensajeDiv.textContent = `Perdiste. La palabra era: ${palabraSecreta}`;
            mensajeDiv.style.color = "#ff5722";
        }
    }
});

// Inicializar
actualizarDisplay();