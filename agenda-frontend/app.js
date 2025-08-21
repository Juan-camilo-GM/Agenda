const API_URL = "http://localhost:3000/contacts";

const form = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const idInput = document.getElementById('contact-id');
const list = document.getElementById('contacts-list');
const searchInput = document.getElementById('search');
const submitBtn = document.getElementById('submit-btn');

// Cargar contactos desde el backend
async function loadContacts(filter = '') {
  const res = await fetch(API_URL);
  const contacts = await res.json();

  list.innerHTML = '';
  contacts
    .filter(c =>
      c.name.toLowerCase().includes(filter.toLowerCase()) ||
      c.phone.includes(filter) ||
      c.email.toLowerCase().includes(filter.toLowerCase())
    )
    .forEach(contact => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${contact.name}</td>
        <td>${contact.phone}</td>
        <td>${contact.email}</td>
        <td>
          <button class="editContact" onclick="editContact('${contact._id}', '${contact.name}', '${contact.phone}', '${contact.email}')">Editar</button>
          <button class="deleteContact" onclick="deleteContact('${contact._id}')">Eliminar</button>
        </td>
      `;
      list.appendChild(row);
    });
}

// Guardar o actualizar contacto
form.addEventListener('submit', async e => {
  e.preventDefault();
  const id = idInput.value;

  const contact = {
    name: nameInput.value,
    phone: phoneInput.value,
    email: emailInput.value
  };

  if (id) {
    // Actualizar (PUT)
    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact)
    });
  } else {
    // Crear (POST)
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(contact)
    });
  }

  form.reset();
  idInput.value = '';
  loadContacts();
  submitBtn.textContent = "Agregar";
});

function editContact(id, name, phone, email) {
  nameInput.value = name;
  phoneInput.value = phone;
  emailInput.value = email;
  idInput.value = id;
  submitBtn.textContent = "Guardar cambios";
  
}

async function deleteContact(id) {
  if (confirm('¿Estás seguro de eliminar este contacto?')) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadContacts();
  }
}

searchInput.addEventListener('input', e => {
  loadContacts(e.target.value);
});


// Cargar contactos al inicio
loadContacts();
