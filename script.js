// Validacion imagen
document.getElementById('archivo').addEventListener('change', function(event) {
    const archivo = event.target.files [0];
    const mensaje = document.getElementById('mensaje');

    if (archivo) {
        const tipo = archivo.type;
        if (tipo==='image/jpeg' || tipo==='image/png' ) {
            mensaje.textContent = 'Archivo válido: ' + archivo.name;
            mensaje.style.color = 'green';
        } else {
            mensaje.textContent = 'Archivo no válido. Por favor, sube una imagen JPEG o PNG.';
            mensaje.style.color = 'red';
            event.target.value = ''; // Limpiar el input si el archivo no es válido
        }
    }
});