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
// Reserva un asiento si está libre. Devuelve un mensaje con el resultado
function reservarAsiento(sala:number[][], fila: number, columna: number): string {
  if (sala[fila][columna] === 1) {
    return "lo siento, el asiento ya está ocupado";
 } else {
    sala[fila][columna] = 1; 
    return "¡reserva confirmada!"
 }
}
// Cuenta cuántos asientos hay libres y cuántos ocupados. Devuelve [libres, ocupados]
function contarAsientos(sala: number[][]): number[] {
  let libres = 0;                       // hoja de libres: ¿con qué número empieza?
  let ocupados = 0;                     // hoja de ocupados: ¿con qué número empieza?
  for (let fila = 0; fila < sala.length; fila++) {
    for (let columna = 0; columna < sala[fila].length; columna++) {
      if (sala[fila][columna] ===1) {  // ¿qué número es "ocupado"?
        ocupados = ocupados + 1;
      } else {
        libres = libres + 1;                     // igual que la línea de ocupados, pero con libres
      }
    }
  }
  return [libres, ocupados];              // entrego las dos hojas
}
// Busca los primeros 2 asientos libres juntos en la misma fila
function buscarDosJuntos(sala: number[][]): string {
  for (let fila = 0; fila < sala.length; fila++) {
    for (let columna = 0; columna < sala[fila].length - 1; columna++) {
      if (sala[fila][columna] === 0 && sala[fila][columna + 1] === 0) {
        return "Hay dos asientos libres juntos en la fila " + fila + ", columnas " + columna + " y " + (columna + 1);
      }
    }
  }
  return "lo siento, no hay dos puestos juntos libres"; 
}
let miSala = crearSala();
console.log(reservarAsiento(miSala,1, 2));
console.log(reservarAsiento(miSala,1, 2));
mostrarSala(miSala);
console.log(contarAsientos(miSala));
console.log(buscarDosJuntos(miSala));
export {};
