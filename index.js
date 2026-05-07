const API_BASE = "http:/localhost:8080/api"

function mostrarAviso(aviso) {
    const avisoEl = document.getElementById("aviso");
    avisoEl.textContent = aviso;
    if (aviso) {
        avisoEl.style.display = "block";
    } else {
        avisoEl.style.display = "none";
    }
}

const formulario = document.getElementById("forumulario");

// Ocultar aviso inicialmente
document.getElementById("aviso").style.display = "none";

formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    if (!formulario.checkValidity()) {
        mostrarAviso("Por favor, complete todos los campos requeridos.");
        return;
    }
//si compruebaPass es inicialmente false (entonces if statement seria verdad por el !)
//entonces va a salir de la funcion por eso ponesmos retun para que salga 
    if (!compruebaPass()) {
        return;
    }

    registrarUsuario(datosFormualario);
    mostrarAviso("Formulario enviado correctamente.");
});

function compruebaPass() {

    if (formulario.password.value !== formulario.password2.value) {
        mostrarAviso("Las contraseñas no coinciden.");
        return false;
    }
    if (formulario.password.value.length < 8){
        mostrarAviso("La contraseña debe tener al menos 8 caracteres.");
        return false;
    }

    mostrarAviso("Contraseñas válidas.");
    return true;

}
document.getElementById("password2").addEventListener("keyup", compruebaPass);

// Funcion para registrar usuario

const datosFormualario = 
{
    nombre: document.getElementById("fname").value,
    apellido: document.getElementById("lname").value,
    email: document.getElementById("email").value,
    password: document.getElementById("password").value
}