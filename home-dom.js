// Guardamos los elementos del HTML una sola vez.
const form = document.getElementById("form-user");
const inputId = document.getElementById("user-id");
const aviso = document.getElementById("aviso");
const tablaUsuarios = document.getElementById("tabla-usuarios");
const contadorUsuarios = document.getElementById("contador-usuarios");
const btnCargar = document.getElementById("btn-cargar");
const btnEliminar = document.getElementById("btn-eliminar");

// Muestra un mensaje en la pantalla.
function mostrarAviso(mensaje, tipo = "info") {
  aviso.textContent = mensaje;
  if (mensaje) {
    aviso.hidden = false;
  } else {
    aviso.hidden = true;
  }
  aviso.dataset.tipo = tipo;
}

// Lee los datos escritos en el formulario.
function leerFormulario() {
  let id = null;

  if (inputId.value) {
    id = Number(inputId.value);
  }

  return {
    id: id,
    nombre: form.nombre.value.trim(),
    apellido: form.apellido.value.trim(),
    email: form.email.value.trim()
  };
}

// Mete un usuario dentro del formulario.
function rellenarFormulario(usuario) {
  if (usuario.id) {
    inputId.value = usuario.id;
  } else {
    inputId.value = "";
  }

  if (usuario.nombre) {
    form.nombre.value = usuario.nombre;
  } else {
    form.nombre.value = "";
  }

  if (usuario.apellido) {
    form.apellido.value = usuario.apellido;
  } else {
    form.apellido.value = "";
  }

  if (usuario.email) {
    form.email.value = usuario.email;
  } else {
    form.email.value = "";
  }

  if (usuario.id) {
    selectedId = usuario.id;
  } else {
    selectedId = null;
  }
}

// Limpia el formulario.
function limpiarFormulario() {
  form.reset();
  selectedId = null;
  mostrarAviso("");
}

// Dibuja la tabla con los usuarios.
function pintarUsuarios(listaUsuarios) {
  tablaUsuarios.innerHTML = "";
  if (listaUsuarios.length === 1) {
    contadorUsuarios.textContent = "1 usuario";
  } else {
    contadorUsuarios.textContent = listaUsuarios.length + " usuarios";
  }

  if (!listaUsuarios.length) {
    tablaUsuarios.innerHTML = '<tr><td colspan="4" class="empty-row">No hay usuarios para mostrar</td></tr>';
    return;
  }

  for (let i = 0; i < listaUsuarios.length; i++) {
    const usuario = listaUsuarios[i];
    const fila = document.createElement("tr");

    if (usuario.id === selectedId) {
      fila.classList.add("selected-row");
    }

    fila.innerHTML = `
      <td>${usuario.id ?? "-"}</td>
      <td>${usuario.nombre ?? "-"}</td>
      <td>${usuario.apellido ?? "-"}</td>
      <td>${usuario.email ?? "-"}</td>
    `;

    fila.addEventListener("click", () => {
      rellenarFormulario(usuario);
      pintarUsuarios(users);
      mostrarAviso(`Usuario ${usuario.id} cargado en el formulario.`);
    });

    tablaUsuarios.appendChild(fila);
  }
}