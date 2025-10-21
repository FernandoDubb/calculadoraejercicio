function calculadoraEjercicio(horas, meta) {
  console.log("Calculando resultados de entrenamiento...\n");

  const diasTotales = horas.length;
  let diasEntreno = 0;
  let sumaHoras = 0;

  for (let i = 0; i < horas.length; i++) {
    sumaHoras += horas[i];
    if (horas[i] > 0) {
      diasEntreno++;
    }
  }

  const promedio = sumaHoras / diasTotales;  
  const cumplio = promedio >= meta; 

  let calificacion = 0;
  let mensaje = "";

  if (promedio < meta * 0.8) {
    calificacion = 1;
    mensaje = "Pudiste haber entrenado más esta semana";
  } else if (promedio < meta) {
    calificacion = 2;
    mensaje = "No está mal, pero podrías mejorar";
  } else {
    calificacion = 3;
    mensaje = "Excelente, cumpliste la meta!";
  }

  const resultado = {
    diasTotales: diasTotales,
    diasEntreno: diasEntreno,
    cumplio: cumplio,
    calificacion: calificacion,
    mensaje: mensaje,
    meta: meta,
    promedio: promedio
  };

  return resultado;
}

const datos = [3, 0, 2, 4.5, 0, 3, 1];
const meta = 2; 

console.log(calculadoraEjercicio(datos, meta));