// El principal objetivo de este desafío es fortalecer tus habilidades en lógica de programación. Aquí deberás desarrollar la lógica para resolver el problema.

let nombres = []; // Inicializa un arreglo vacío para almacenar los nombres de los amigos

// Reiniciar la lista al recargar la página
window.onload = function () {
  localStorage.removeItem("nombresAmigos"); // Elimina los datos almacenados en localStorage
  nombres = []; // Reinicia el arreglo de nombres
  mostrarLista(); // Actualiza la interfaz mostrando la lista vacía
};

function agregarAmigo() {
  const input = document.getElementById("amigo"); // Obtiene el campo de entrada por su ID
  const nombre = input.value.trim(); // Elimina espacios en blanco al inicio y final del texto

  if (nombre === "") { // Verifica si el campo está vacío
    alert("Ingresa un nombre válido."); // Muestra una alerta si no hay nombre
    return; // Sale de la función sin continuar
  }

  nombres.push(nombre); // Agrega el nombre al arreglo
  guardarEnLocalStorage(); // Guarda el arreglo actualizado en localStorage
  mostrarLista(); // Actualiza la lista en pantalla
  input.value = ""; // Limpia el campo de entrada
}

function mostrarLista() {
  const lista = document.getElementById("listaAmigos"); // Obtiene el elemento UL donde se mostrará la lista
  lista.innerHTML = ""; // Limpia el contenido anterior de la lista

  // Recorre el arreglo de nombres y crea un elemento <li> por cada uno
  nombres.forEach((nombre) => {
    const li = document.createElement("li"); // Crea un nuevo elemento de lista
    li.textContent = nombre; // Asigna el nombre como contenido del <li>
    lista.appendChild(li); // Agrega el <li> al <ul>
  });
}

function sortearAmigo() {
  if (nombres.length === 0) { // Verifica si la lista está vacía
    alert("La lista está vacía. Agrega al menos un nombre."); // Muestra una alerta
    return; // Sale de la función
  }

  const indiceAleatorio = Math.floor(Math.random() * nombres.length); // Genera un índice aleatorio
  const nombreSorteado = nombres[indiceAleatorio]; // Obtiene el nombre sorteado

  const resultado = document.getElementById("resultado"); // Obtiene el elemento UL donde se mostrará el resultado
  resultado.innerHTML = `<li>🎉 El amigo secreto es: ${nombreSorteado}</li>`; // Muestra el nombre sorteado en pantalla
}

function guardarEnLocalStorage() {
  localStorage.setItem("nombresAmigos", JSON.stringify(nombres)); // Guarda el arreglo en localStorage como cadena JSON
}

// Función para reiniciar la lista manualmente
function reiniciarLista() {
  if (confirm("¿Estás seguro de que deseas reiniciar la lista?")) { // Muestra una confirmación al usuario
    nombres = []; // Vacía el arreglo
    localStorage.removeItem("nombresAmigos"); // Elimina los datos guardados
    mostrarLista(); // Actualiza la lista en pantalla
    document.getElementById("resultado").innerHTML = ""; // Limpia el resultado del sorteo
  }
}
