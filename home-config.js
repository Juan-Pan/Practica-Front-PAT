const API_BASE = "http://localhost:8080/api";
const USER_ENDPOINT = `${API_BASE}/user`;

// Datos de ejemplo para practicar si el backend no responde.
const demoUsers = [
  { id: 1, nombre: "Ana", apellido: "Pérez", email: "ana@example.com" },
  { id: 2, nombre: "Luis", apellido: "Gómez", email: "luis@example.com" }
];

let users = [];
let selectedId = null;