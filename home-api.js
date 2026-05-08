// GET: pedir los usuarios al backend.
async function getUsuarios() {
  try {
    mostrarAviso("Cargando usuarios...");

    const respuesta = await fetch(USER_ENDPOINT, {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    });

    if (!respuesta.ok) {
      throw new Error(`Error ${respuesta.status}`);
    }

    const datos = await respuesta.json();
      if (Array.isArray(datos)) {
        users = datos;
      } else {
        users = [];
      }
    pintarUsuarios(users);
    mostrarAviso("Usuarios cargados correctamente.");
  } catch (error) {
    console.error("Error al hacer GET:", error);
    users = demoUsers;
    pintarUsuarios(users);
    mostrarAviso("No se pudo conectar al backend. Se muestran datos de ejemplo.");
  }
}

// PUT: actualizar un usuario.
async function putUsuario(usuario) {
  try {
    if (!usuario.id) {
      mostrarAviso("Selecciona un usuario antes de actualizarlo.", "error");
      return;
    }

    const respuesta = await fetch(`${USER_ENDPOINT}/${usuario.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(usuario)
    });

    if (!respuesta.ok) {
      throw new Error(`Error ${respuesta.status}`);
    }

    mostrarAviso(`Usuario ${usuario.id} actualizado correctamente.`);
    selectedId = usuario.id;
    await getUsuarios();
  } catch (error) {
    console.error("Error al hacer PUT:", error);
    mostrarAviso("No se pudo actualizar. Revisa el endpoint.", "error");
  }
}

// DELETE: borrar un usuario.
async function deleteUsuario(id) {
  try {
    if (!id) {
      mostrarAviso("Selecciona un usuario antes de eliminarlo.", "error");
      return;
    }

    const respuesta = await fetch(`${USER_ENDPOINT}/${id}`, {
      method: "DELETE"
    });

    if (!respuesta.ok) {
      throw new Error(`Error ${respuesta.status}`);
    }

    mostrarAviso(`Usuario ${id} eliminado correctamente.`);
    limpiarFormulario();
    await getUsuarios();
  } catch (error) {
    console.error("Error al hacer DELETE:", error);
    mostrarAviso("No se pudo eliminar. Revisa el endpoint.", "error");
  }
}

// Eventos de la página.
btnCargar.addEventListener("click", getUsuarios);

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    mostrarAviso("Completa todos los campos obligatorios.", "error");
    return;
  }

  await putUsuario(leerFormulario());
});

btnEliminar.addEventListener("click", async () => {
      let id = selectedId;

      if (inputId.value) {
        id = Number(inputId.value);
      }

      await deleteUsuario(id);
});

form.addEventListener("reset", () => {
  selectedId = null;
  mostrarAviso("");
  setTimeout(() => pintarUsuarios(users), 0);
});

// Arranque de la pantalla.
getUsuarios();