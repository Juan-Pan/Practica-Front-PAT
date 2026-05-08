const API_BASE = "http://localhost:8080/api";

function mostrarAviso(aviso) {
    const avisoEl = document.getElementById("aviso");
    avisoEl.textContent = aviso;
    if (aviso) {
        avisoEl.style.display = "block";
    } else {
        avisoEl.style.display = "none";
    }
}


const formulario = document.getElementById("form-login");

// Enviar al hacer submit
formulario.addEventListener("submit", async function (event) {
  event.preventDefault();

  // Validación HTML5 básica
  if (!formulario.checkValidity()) {
    formulario.reportValidity();
    mostrarAviso("Rellene todos los campos requeridos");
    return;
  }

  const login = {
    email: formulario.email.value,
    password: formulario.password.value
  };

  // Llamada al backend
  await loginUsuario(login);
});

async function loginUsuario(credentiales) {
  try {
    // Deshabilitar botón mientras se procesa (opcional)
    const btn = formulario.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;

    const respuesta = await fetch(`${API_BASE}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(credentiales)
    });

    if (respuesta.ok) {
      // El backend devuelve el usuario (sin password si usas @JsonIgnore)
      const user = await respuesta.json();

      // Guardar información útil del usuario (sin contraseña)
      // Ten cuidado: preferible usar token; aquí sólo ejemplo simple
      localStorage.setItem("user", JSON.stringify(user));

      mostrarAviso("Inicio de sesión correcto");
      // Redirigir a home
      window.location.href = "home.html";
    } else if (respuesta.status === 401) {
      mostrarAviso("Email o contraseña incorrectos");
    } else if (respuesta.status === 400) {
      const text = await respuesta.text();
      mostrarAviso(text || "Petición inválida");
    } else {
      mostrarAviso("Error del servidor. Inténtalo más tarde.");
    }
  } catch (error) {
    console.error("Error en loginUsuario:", error);
    mostrarAviso("Error de red. Comprueba la conexión o el servidor.");
  } finally {
    const btn = formulario.querySelector('button[type="submit"]');
    if (btn) btn.disabled = false;
  }
}