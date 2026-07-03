// ==========================================
// 1. CAPTURA DE ELEMENTOS DEL HTML
// ==========================================
const nombre = document.getElementById("nombre");
const apellido = document.getElementById("apellidos");
const edad = document.getElementById("edad");
const caja = document.getElementById("tarjeta"); // Aquí se pintarán las tarjetas
const btnSave = document.getElementById("btn-save");

// ==========================================
// 2. ARREGLO GLOBAL PARA GUARDAR LOS DATOS
// ==========================================
const datos = [];

// ==========================================
// 3. FUNCIÓN: CREAR EL MOLDE HTML DE LA TARJETA
// ==========================================
const tarjeta = (dato) => {
    return `
        <div class="col-md-5">
            <div class="card shadow-sm text-start mb-3">
                <div class="card-body">
                    <h5 class="card-title text-primary">${dato.nombre} ${dato.apellido}</h5>
                    <p class="card-text mb-1"><strong>Edad:</strong> ${dato.edad} años</p>
                    <p class="card-text mb-1"><strong>Sexo:</strong> ${dato.sexo}</p>
                    <p class="card-text"><strong>Comida(s):</strong> ${dato.comida}</p>
                </div>
            </div>
        </div>
    `;
};

// ==========================================
// 4. FUNCIÓN: PINTAR LAS TARJETAS EN EL HTML
// ==========================================
const renderizarTarjeta = (listaDatos) => {
    // Transformamos el array de datos en un array de strings HTML
    const ListaRenderizar = listaDatos.map((date) => {
        return tarjeta(date); 
    });
    // Juntamos todo el HTML y lo metemos dentro del contenedor "caja"
    caja.innerHTML = ListaRenderizar.join("");
};

// ==========================================
// 5. EVENTO: CLIC EN EL BOTÓN GUARDAR
// ==========================================
btnSave.addEventListener("click", () => {

    // A. Capturar texto y limpiar espacios vacíos
    const dataName = nombre.value.trim();
    const dataApe  = apellido.value.trim();
    
    // B. Capturar edad y convertirla a número entero
    const dataEdad = parseInt(edad.value, 10); 
    
    // C. Capturar el Radio Button de Sexo (el que esté marcado en este instante)
    const sexoSeleccionado = document.querySelector('input[name="sexo"]:checked');
    const dataSex  = sexoSeleccionado ? sexoSeleccionado.value : "";
    
    // D. Capturar los Checkboxes de Comida que estén seleccionados
    const checkboxesComida = document.querySelectorAll('input[name="comida"]:checked');
    const listaComidas = Array.from(checkboxesComida).map(cb => cb.value);
    // Si seleccionó comidas, las junta con coma (ej: "Pizza, Tacos"). Si no, pone "Ninguna"
    const dataFood = listaComidas.length > 0 ? listaComidas.join(", ") : "Ninguna"; 

    // E. CONDICIONAL: Validar que los campos obligatorios no estén vacíos
    if (dataName !== "" && dataApe !== "" && !isNaN(dataEdad) && dataSex !== "") {
        
        // Creamos el objeto y lo guardamos en el array global
        datos.push({
            nombre: dataName,
            apellido: dataApe,
            edad: dataEdad,
            sexo: dataSex,
            comida: dataFood
        });

        // F. LIMPIAR EL FORMULARIO PARA EL SIGUIENTE REGISTRO
        nombre.value = "";
        apellido.value = "";
        edad.value = "";
        
        // Desmarcar el Radio Button de sexo
        if (sexoSeleccionado) sexoSeleccionado.checked = false; 
        
        // Desmarcar TODOS los checkboxes de comida
        document.querySelectorAll('input[name="comida"]').forEach(cb => cb.checked = false);

        // G. RENDERIZAR: Actualizar la pantalla con los nuevos datos
        renderizarTarjeta(datos);

    } else {
        // Alerta por si falta rellenar algo
        alert("Por favor, rellena todos los campos del formulario.");
    }
});