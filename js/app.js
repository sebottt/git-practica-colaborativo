const formTarea = document.getElementById('form-tarea');
const inputTarea = document.getElementById('input-tarea');
const listaTareas = document.getElementById('lista-tareas');
const resumenTareas = document.getElementById('resumen-tareas');

let tareas = [
  { texto: 'Revisar el manual de Git y GitHub', completada: false },
  { texto: 'Configurar repositorio remoto en GitHub', completada: false }
];

function renderizarTareas() {
  listaTareas.innerHTML = '';

  tareas.forEach((tarea, indice) => {
    const li = document.createElement('li');
    li.className = 'item-tarea';

    const span = document.createElement('span');
    span.className = 'texto-tarea';
    span.textContent = tarea.texto;

    const btnEliminar = document.createElement('button');
    btnEliminar.className = 'btn-eliminar';
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.addEventListener('click', () => {
      tareas.splice(indice, 1);
      renderizarTareas();
    });

    li.appendChild(span);
    li.appendChild(btnEliminar);
    listaTareas.appendChild(li);
  });

  resumenTareas.textContent = `Total de tareas: ${tareas.length}`;
}

formTarea.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const texto = inputTarea.value.trim();
  if (!texto) return;

  tareas.push({ texto, completada: false });
  inputTarea.value = '';
  renderizarTareas();
});

renderizarTareas();
