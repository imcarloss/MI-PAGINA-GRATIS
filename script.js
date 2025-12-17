document.addEventListener('DOMContentLoaded', () => {
    const boton = document.getElementById('cambiarColorBtn');
    const cuerpo = document.body;
    
    boton.addEventListener('click', () => {
        // Tu código JavaScript: cambiamos el color de fondo del body
        const colores = ['#f0f0f0', '#ffc0cb', '#add8e6', '#90ee90']; // Colores suaves
        const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
        cuerpo.style.backgroundColor = colorAleatorio;
        
        console.log("¡Color cambiado!");
    });
});