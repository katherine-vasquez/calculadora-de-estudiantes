let miNombre = "Katherine";
let miEdad = 30;
let misCalificaciones = [4.2, 5.0, 4.5, 5.0, 4.1];
let soyPremiada = true;

console.log (
    miNombre,
    miEdad,
    misCalificaciones,
    soyPremiada
)

function calcularPromedio(calificaciones) { 
    let suma = 0; 
    for (let i = 0; i < calificaciones.length; i++) {
        suma = suma + calificaciones[i]  ;
    }
    return suma / calificaciones.length;
}

let miPromedio = calcularPromedio(misCalificaciones);


console.log(miPromedio);

console.log(
    aprobo(miPromedio)
);

console.log(
    anosParaGraduarse(miEdad)
);

function evaluarDesempeño(promedio) {

    // Si promedio > 4.5
    if (promedio > 4.5) {

        console.log("¡Excelente desempeño!");

    // Si promedio > 4.0
    } else if (promedio > 4.0) {

        console.log("Muy buen trabajo");

    // Si promedio >= 3.0
    } else if (promedio >= 3.0) {

        console.log("Aprobado");

    // Si promedio < 3.0
    } else {

        console.log("Requiere mejora");
    }
}

evaluarDesempeño(miPromedio);

function aprobo(promedio) {

    if (promedio >= 3.0) {

        return true;

    } else {

        return false;
    }
}

function anosParaGraduarse(edadActual) {

    return 2026 + 4 - edadActual;
}



function mostrarCalificaciones(calificaciones) {

    for (let i = 0; i < calificaciones.length; i++) {
    
    console.log(
    "Corte " +
    (i + 1) +
    ": " +
    calificaciones[i]
);

    }
}

mostrarCalificaciones(misCalificaciones);


let estudiantes = [
  { nombre: "Juan", calificaciones: [4.2, 4.5, 4.8, 4.0, 4.3] },
  { nombre: "María", calificaciones: [3.5, 3.8, 3.9, 3.6, 3.7] },
  { nombre: "Pedro", calificaciones: [4.7, 4.9, 4.8, 5.0, 4.6] }
];

function mostrarEstudiantes(estudiantes) {

    for (let i = 0; i < estudiantes.length; i++) {

        let estudiante = estudiantes[i];

        let promedio = calcularPromedio(estudiante.calificaciones);

        if (promedio > 4.0) {

            console.log(
                estudiante.nombre +
                " - Promedio: " +
                promedio.toFixed(2)
            );
        }
    }
}
 
mostrarEstudiantes(estudiantes);