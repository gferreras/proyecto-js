// script.js
// ============================================
// MI PRIMER SCRIPT JAVASCRIPT - PASO A PASO
// ============================================

// 1. Mensaje en consola al cargar
// console.log es una función que nos permite mostrar mensajes en la consola del navegador para depuración o información.
//new Date() es un objeto que representa la fecha y hora actual. toLocaleString() convierte esa fecha a una cadena legible según la configuración regional del usuario.
console.log("✅ Script.js cargado correctamente");
console.log("📅 Fecha actual:", new Date().toLocaleString());

// 2. Cambiar contenido dinámicamente
//
document.getElementById("titulo").textContent = "¡JavaScript Funcionando!";

// 3. Agregar interactividad al botón
//
const miBoton = document.getElementById("miBoton");

miBoton.addEventListener("click", function() {
    // Cambiar texto del botón
    this.textContent = "¡Hiciste clic una vez!";
   
    // Cambiar color aleatorio del título
    const colores = ["#FF5733", "#33FF57", "#3357FF", "#F333FF"];
    const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
    document.getElementById("titulo").style.color = colorAleatorio;
   
    // Mostrar mensaje en consola
    console.log("🖱️ Botón clickeado - Color cambiado a:", colorAleatorio);
   
    // Crear nuevo elemento después de 1 segundo
    setTimeout(() => {
        const nuevoParrafo = document.createElement("p");
        nuevoParrafo.textContent = "Nuevo elemento creado con JavaScript!";
        nuevoParrafo.style.color = colorAleatorio;
        document.getElementById("contenedor-principal").appendChild(nuevoParrafo);
    }, 1000);
});

// 4. Validar que elementos existen
console.log("🔍 Elementos encontrados:");
console.log("- Título:", document.getElementById("titulo"));
console.log("- Botón:", document.getElementById("miBoton"));
console.log("- Contenedor:", document.getElementById("contenedor-principal"));

// 5. Mensaje final
console.log("🎉 ¡Script configurado y listo para usar!");