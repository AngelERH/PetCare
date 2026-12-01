document.querySelectorAll('nav a').forEach(enlace => {
enlace.addEventListener('click', () => {
const seccion = document.querySelector(enlace.getAttribute('href'));
if (seccion?.tagName === 'DETAILS') seccion.open = true;
});
});

document.getElementById('buscar').addEventListener('input', function() {
const texto = this.value.toLowerCase();

document.querySelectorAll('.seccion').forEach(seccion => {
const coincide = seccion.textContent.toLowerCase().includes(texto);
seccion.style.display = coincide ? '' : 'none';
if (coincide && texto) seccion.open = true;
});
});

document.getElementById('formulario').addEventListener('submit', function(evento) {
evento.preventDefault();

const datos = new FormData(this);
const destinatario = 'petcarecontacto001@gmail.com';
const asunto = encodeURIComponent('PetCare - ' + datos.get('motivo'));

const mensaje = encodeURIComponent(
'Nombre: ' + datos.get('nombre') +
'\nCorreo: ' + datos.get('correo') +
'\n\nMensaje:\n' + datos.get('mensaje')
);

window.open(
'https://mail.google.com/mail/?view=cm&fs=1&to=' +
encodeURIComponent(destinatario) + '&su=' + asunto + '&body=' + mensaje,
'_blank'
);
});
