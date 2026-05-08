const API_BASE = "http://localhost:8080/api"

function mostrarAviso(aviso) {
    const avisoEl = document.getElementById("aviso");
    avisoEl.textContent = aviso;
    if (aviso) {
        avisoEl.style.display = "block";
    } else {
        avisoEl.style.display = "none";
    }
}

const formulario = document.getElementById("formulario");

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

    const datosFormulario = {
        nombre: formulario.fname.value,
        apellido: formulario.lname.value,
        email: formulario.email.value,
        password: formulario.password.value
    };

    registrarUsuario(datosFormulario);
    mostrarAviso("Formulario enviado correctamente.");
});

function compruebaPass() {

    if (formulario.password.value !== formulario.password2.value) {
        mostrarAviso("Las contraseñas no coinciden.");
        return false;
    }
    if (formulario.password.value.length < 8) {
        mostrarAviso("La contraseña debe tener al menos 8 caracteres.");
        return false;
    }

    mostrarAviso("Contraseñas válidas.");
    return true;
}

document.getElementById("password2").addEventListener("keyup", compruebaPass);

// Funcion para crear el usuario
async function registrarUsuario(datosFormulario) {
    try {
        const respuesta = await fetch(`${API_BASE}/user`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datosFormulario)
        });

        if (respuesta.status == 400 || respuesta.status == 409) {
            throw new Error(`Error ${respuesta.status}: ${respuesta.statusText}`);
        }

        const datos = await respuesta.json();
        console.log("Usuario registrado:", datos);
        return datos;
    } catch (error) {
        console.error("Error al registrar usuario:", error);
        mostrarAviso("Error al registrar el usuario: " + error.message);
    }
}