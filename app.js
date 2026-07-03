// 1. CAPTURA DE ELEMENTOS DEL HTML
const nombre = document.getElementById("nombre");
const apellido = document.getElementById("apellidos");
const edad = document.getElementById("edad");
const pais = document.getElementById("pais"); // <-- AGREGADO
const caja = document.getElementById("tarjeta"); 
const btnSave = document.getElementById("btn-save");

// ARREGLO GLOBAL
const datos = [];

// 2. FUNCIÓN: DISEÑO DE LA TARJETA (Modificado para mostrar País)
const tarjeta = (dato) => {
    return `
        <div class="col-md-4 mb-3">
            <div class="card shadow-sm text-start">
                <div class="card-body">
                    <h5 class="card-title text-primary">${dato.nombre} ${dato.apellido}</h5>
                    <p class="card-text mb-1"><strong>Edad:</strong> ${dato.edad} años</p>
                    <p class="card-text mb-1"><strong>Sexo:</strong> ${dato.sexo}</p>
                    <p class="card-text mb-1"><strong>País:</strong> ${dato.pais}</p> <p class="card-text"><strong>Comida(s):</strong> ${dato.comida}</p>
                </div>
            </div>
        </div>
    `;
};

// 3. FUNCIÓN: PINTAR EN PANTALLA
const renderizarTarjeta = (listaDatos) => {
    const ListaRenderizar = listaDatos.map((date) => {
        return tarjeta(date); 
    });
    caja.innerHTML = ListaRenderizar.join("");
};

// 4. EVENTO CLIC
btnSave.addEventListener("click", () => {
    const dataName = nombre.value.trim();
    const dataApe  = apellido.value.trim();
    const dataEdad = parseInt(edad.value, 10); 
    const dataPais = pais.value; // <-- AGREGADO: Captura el país seleccionado
    
    // Capturar Radio de Sexo
    const sexoSeleccionado = document.querySelector('input[name="sexo"]:checked');
    const dataSex  = sexoSeleccionado ? sexoSeleccionado.value : "";
    
    // Capturar múltiples Checkboxes de comida
    const checkboxesComida = document.querySelectorAll('input[name="comida"]:checked');
    const listaComidas = Array.from(checkboxesComida).map(cb => cb.value);
    const dataFood = listaComidas.length > 0 ? listaComidas.join(", ") : "Ninguna"; 

    // VALIDACIÓN
    if (dataName !== "" && dataApe !== "" && !isNaN(dataEdad) && dataSex !== "") {
        
        // Guardar en el array incluyendo el país
        datos.push({
            nombre: dataName,
            apellido: dataApe,
            edad: dataEdad,
            sexo: dataSex,
            pais: dataPais, // <-- AGREGADO
            comida: dataFood
        });

        // LIMPIAR FORMULARIO
        nombre.value = "";
        apellido.value = "";
        edad.value = "";
        pais.selectedIndex = 0; // Regresa el select a la primera opción (México)
        if (sexoSeleccionado) sexoSeleccionado.checked = false; 
        document.querySelectorAll('input[name="comida"]').forEach(cb => cb.checked = false);

        // MOSTRAR RESULTADOS
        renderizarTarjeta(datos);

    } else {
        alert("Por favor, rellena los campos obligatorios (Nombre, Apellido, Edad y Sexo).");
    }
});