  
// Obtener el formulario
const formulario = document.getElementById("formulario-inscripcion");

// Evento cuando se envia el formulario
formulario.addEventListener("submit", function(event) {

    // Evitar que la pagina se recargue
    event.preventDefault();

    // Mostrar alerta cuando se envia el formulario
    Swal.fire({
        icon: 'success',
        title: 'Formulario de inscripcion enviado',
        text: 'Se envio correctamente su inscripcion',
        timer: 1500,
        showConfirmButton: false
    });

    // Limpiar los campos del formulario
    formulario.reset();

});
