const nombresAmigos = [];

// Añade un nombre 
function agregarAmigo() {
  const input = document.getElementById('amigo');
  if (!input) { console.error('Elemento #amigo no encontrado'); return; }

  const nombre = input.value.trim();
  const soloLetras = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

  if (nombre === '') {
    alert('Por favor, escribe un nombre.');
    return;
  }
  if (!soloLetras.test(nombre)) {
    alert('El nombre solo puede contener letras y espacios.');
    return;
  }

  nombresAmigos.push(nombre);
  input.value = '';
  actualizarLista();
}

// Actualiza la lista
function actualizarLista() {
  const lista = document.getElementById('listaAmigos');
  if (!lista) { console.error('Elemento #listaAmigos no encontrado'); return; }

  lista.innerHTML = '';
  nombresAmigos.forEach(n => {
    const li = document.createElement('li');
    li.textContent = n;
    lista.appendChild(li);
  });
}

// Sortea el amigo 
function sortearAmigo() {
  const resultado = document.getElementById('resultado');

  if (nombresAmigos.length === 0) {
    alert('No hay nombres para sortear.');
    if (resultado) resultado.innerHTML = '';
    return;
  }

  const indice = Math.floor(Math.random() * nombresAmigos.length);
  const seleccionado = nombresAmigos[indice];

  if (resultado) {
    resultado.innerHTML = `<li> El amigo secreto es: <strong>${seleccionado}</strong> </li>`;
  } else {
    console.log('El amigo secreto es:', seleccionado);
  }
}

