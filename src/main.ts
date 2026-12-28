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
// Muestra una sala con un título y sus resultados
function probarSala(titulo: string, sala: number[][]): void {
  console.log("===== " + titulo + " =====");
  mostrarSala(sala);
  console.log(contarAsientos(sala));   // la función que cuenta libres y ocupados
  console.log(buscarDosJuntos(sala));   // la función que busca dos asientos juntos
}
// Crea una sala con todos los asientos ocupados
function crearSalaLlena(): number[][] {
  let sala = crearSala();
  for (let fila = 0; fila < sala.length; fila++) {
    for (let columna = 0; columna < sala[fila].length; columna++) {
      reservarAsiento(sala,fila,columna);
    }
  }
  return sala;
}
let sala2 = crearSala();
reservarAsiento(sala2, 0, 0);
reservarAsiento(sala2, 0, 1);
reservarAsiento(sala2, 0, 2);
reservarAsiento(sala2, 3, 4);
probarSala("2. Sala a medias", sala2);
probarSala("1. Sala vacía", crearSala());
let sala3 = crearSalaLlena();
sala3[0][3] = 0;
sala3[2][7] = 0;
sala3[5][0] = 0;
probarSala("3. Casi llena, solo asientos sueltos", sala3);

probarSala("4. Sala llena", crearSalaLlena());
export {};

