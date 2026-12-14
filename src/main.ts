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
// Muestra la sala en la consola: X = ocupado, L = libre
function mostrarSala(sala: number[][]): void { 
  let cabecera = "    ";
  for (let col = 0; col < 10; col++) {
    cabecera = cabecera + col + " ";
  }
  console.log(cabecera);
  for (let fila = 0; fila < sala.length; fila++) {
  let linea = "F" + fila + ": ";
   for (let asiento = 0; asiento < sala[fila].length; asiento++) {
    if (sala[fila][asiento] === 1) {
      linea = linea + "X ";
  } else {
      linea = linea + "L "
  }
}
console.log(linea);
  }
}
let miSala = crearSala();
miSala[1][2] = 1;
mostrarSala(miSala);
export {};
