if (typeof document !== "undefined") {
  import("./style.css").then(() => {
    const app = document.querySelector<HTMLParagraphElement>("#app");
    if (app) {
      app.textContent = "If you can see this, Tailwind is working.";
    }
  });
}

console.log("Hello from src/main.ts");
// Crea la sala del cine: 8 filas x 10 asientos, todos libres (0)
function crearSala(): number[][] {
  let sala: number[][] = []; 
  for (let fila = 0; fila < 8; fila++) {
    let filaActual: number[] = []
    for ( let asiento = 0; asiento < 10; asiento++) {
      filaActual.push(0);
    }
    sala.push(filaActual);
  }
  return sala;
} 
console.log(crearSala());
export {};
