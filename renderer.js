const nocuenta = document.getElementById("nocuenta");
const nombre = document.getElementById("nombre");
const asignatura = document.getElementById("asignatura");
const nota1 = document.getElementById("nota1");
const nota2 = document.getElementById("nota2");
const nota3 = document.getElementById("nota3");

const registrar = document.getElementById("registrar");
const btnLimpiar = document.getElementById("limpiar");
const buscarNombre = document.getElementById("buscarNombre");

const tablaProducto = document.getElementById("tabla_producto");
const totalEstudiantes = document.getElementById("totalEstudiantes");
const totalAprobados = document.getElementById("totalAprobados");
const totalReprobados = document.getElementById("totalReprobados");
const promedioGeneral = document.getElementById("promedioGeneral");

let estudiantes = [];
let indiceEditar = null;

registrar.addEventListener('click', function() {
    if (nocuenta.value.trim() === '' || nombre.value.trim() === '' || asignatura.value.trim() === '' || nota1.value === '' || nota2.value === '' || nota3.value === '') {
        alert('Por favor, complete todos los campos.');
        return;
    }

    const n1 = Number(nota1.value);
    const n2 = Number(nota2.value);
    const n3 = Number(nota3.value);

    if (n1 < 0 || n1 > 100 || n2 < 0 || n2 > 100 || n3 < 0 || n3 > 100) {
        alert('Las notas deben estar entre 0 y 100.');
        return;
    }

    const promedioFinal = (n1 + n2 + n3) / 3;
    const estadoEstudiante = promedioFinal >= 70 ? 'Aprobado' : 'Reprobado';

    let nuevoEstudiante = {
        nocuenta: nocuenta.value,
        nombre: nombre.value,
        asignatura: asignatura.value,
        nota1: n1,
        nota2: n2,
        nota3: n3,
        promedio: promedioFinal,
        estado: estadoEstudiante
    };

    if (indiceEditar === null) {
        estudiantes.push(nuevoEstudiante);
    } else {
        estudiantes[indiceEditar] = nuevoEstudiante;
        indiceEditar = null;
        registrar.textContent = 'Registrar Estudiante';
    }

    mostrarEstudiantes(estudiantes);
    limpiarFormulario();
});

btnLimpiar.addEventListener('click', function() {
    limpiarFormulario();
});

buscarNombre.addEventListener('input', function() {
    const texto = buscarNombre.value.toLowerCase();
    const filtrados = estudiantes.filter(estudiante => 
        estudiante.nombre.toLowerCase().includes(texto)
    );
    mostrarEstudiantes(filtrados);
});

function mostrarEstudiantes(listaAMostrar) {
    tablaProducto.innerHTML = '';

    listaAMostrar.forEach(function(item, index) {
        let fila = document.createElement('tr');
        fila.innerHTML = `
        <td>${item.nocuenta}</td>
        <td>${item.nombre}</td>
        <td>${item.asignatura}</td>
        <td>${item.nota1.toFixed(0)}</td>
        <td>${item.nota2.toFixed(0)}</td>
        <td>${item.nota3.toFixed(0)}</td>
        <td>${item.promedio.toFixed(2)}</td>
        <td>${item.estado}</td>
        <td>
            <button class="btnEditar" onclick="editarEstudiante(${index})">Editar</button>
            <button class="btnEliminar" onclick="eliminarEstudiante(${index})">Eliminar</button>
        </td>
        `;
        tablaProducto.appendChild(fila);
    });

    actualizarEstadisticas();
}

function editarEstudiante(index) {
    let item = estudiantes[index];

    nocuenta.value = item.nocuenta;
    nombre.value = item.nombre;
    asignatura.value = item.asignatura;
    nota1.value = item.nota1;
    nota2.value = item.nota2;
    nota3.value = item.nota3;

    indiceEditar = index;
    registrar.textContent = "Actualizar Estudiante";
}

function eliminarEstudiante(index) {
    let confirmar = confirm("¿Está seguro de que desea eliminar este registro?");
    if (confirmar) {
        estudiantes.splice(index, 1);
        mostrarEstudiantes(estudiantes);
        limpiarFormulario();
    }
}

function limpiarFormulario() {
    nocuenta.value = '';
    nombre.value = '';
    asignatura.value = '';
    nota1.value = '';
    nota2.value = '';
    nota3.value = '';
    indiceEditar = null;
    registrar.textContent = "Registrar Estudiante";
}

function actualizarEstadisticas() {
    const total = estudiantes.length;
    let aprobados = 0;
    let reprobados = 0;
    let sumaPromedios = 0;

    estudiantes.forEach(function(item) {
        sumaPromedios += item.promedio;
        if (item.estado === 'Aprobado') {
            aprobados++;
        } else {
            reprobados++;
        }
    });

    const promedioGral = total > 0 ? (sumaPromedios / total) : 0;

    totalEstudiantes.textContent = total;
    totalAprobados.textContent = aprobados;
    totalReprobados.textContent = reprobados;
    promedioGeneral.textContent = promedioGral.toFixed(2);
}
