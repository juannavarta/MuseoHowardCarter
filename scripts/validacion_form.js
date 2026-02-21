const formulario = document.querySelector(".form");

if (formulario) {

    formulario.addEventListener("submit", function(event) {

        event.preventDefault();

        let formularioValido = true;

        const selectorExpo = formulario.querySelector("#selector-expo");
        if(selectorExpo){
            if (selectorExpo.value === "0") {
                quitarError(selectorExpo);
                formularioValido = false;
                selectorExpo.style.border = "2px solid red";
                mostrarError(selectorExpo, "Debe elegir una exposición");
            } else {
                quitarError(selectorExpo);
                selectorExpo.style.border = "";
            }

        }
        const fechaReserva = formulario.querySelectorAll(".fechaReserva");

        const min = new Date().toISOString().split("T")[0];
        const fechaMax = new Date();
        fechaMax.setDate(fechaMax.getDate() + 14);
        const max = fechaMax.toISOString().split("T")[0];

        for (let i = 0; i < fechaReserva.length; i++) {
            const input = fechaReserva[i];

            if (input.value === "") {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "La fecha de reserva es obligatoria");
            } else if (input.value < min) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "La fecha de reserva debe ser posterior a la actual");
            } else if (input.value > max) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "La fecha de reserva debe ser en las próximas dos semanas");
            } else {
                quitarError(input);
                input.style.border = "";
            }
        }

        const nombres = formulario.querySelectorAll(".nombre");

        for (let i = 0; i < nombres.length; i++) {
            const input = nombres[i];

            if (input.value === "") {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El nombre es obligatorio");
            } else if (input.value.trim().length < 2) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El nombre debe tener al menos 2 caracteres");
            } else if (input.value.trim().length > 20) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El nombre debe tener menos de 20 caracteres");
            } else if (/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(input.value) === false) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El nombre solo puede contener letras y espacios");
            } else {
                input.style.border = "";
                quitarError(input);
            };
        };

        const apellidos = formulario.querySelectorAll(".apellido");

        for (let i = 0; i < apellidos.length; i++) {
            const input = apellidos[i];

            if (input.value === "") {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El apellido es obligatorio");
            } else if (input.value.trim().length < 2) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El apellido debe tener al menos 2 caracteres");
            } else if (input.value.trim().length > 20) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El apellido debe tener menos de 20 caracteres");
            } else if (/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(input.value) === false) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El apellido solo puede contener letras y espacios");
            } else {
                input.style.border = "";
                quitarError(input);
            };
        };

        const dnis = formulario.querySelectorAll(".dni");

        for (let i = 0; i < dnis.length; i++) {
            const input = dnis[i];

            if (input.value === "") {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El DNI es obligatorio");
            } else if (input.value.trim().length < 7) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El DNI debe tener al menos 7 caracteres");
            } else if (input.value.trim().length > 8) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El DNI debe tener menos de 8 caracteres");
            } else if (/^[0-9]+$/.test(input.value) === false) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El DNI solo puede contener numeros");
            } else {
                input.style.border = "";
                quitarError(input);
            };
        };

        const fechaNacimiento = formulario.querySelectorAll(".fechaNacimiento");

        for (let i = 0; i < fechaNacimiento.length; i++) {
            const input = fechaNacimiento[i];

            if (input.value === "") {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "La fecha de nacimiento es obligatoria");
            } else {
                input.style.border = "";
                quitarError(input);
            };
        };

        const telefonos = formulario.querySelectorAll(".telefono");

        for (let i = 0; i < telefonos.length; i++) {
            const input = telefonos[i];

            if (input.value === "") {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El teléfono es obligatorio");
            } else if (input.value.trim().length < 7) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El teléfono debe tener al menos 7 caracteres");
            } else if (/^[0-9]+$/.test(input.value) === false) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El teléfono solo puede contener numeros");
            } else {
                input.style.border = "";
                quitarError(input);
            };
        };

        const correos = formulario.querySelectorAll(".correo");

        for (let i = 0; i < correos.length; i++) {
            const input = correos[i];

            if (input.value === "") {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El correo es obligatorio");
            } else if (input.value.trim().length < 7) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El correo debe tener al menos 7 caracteres");
            } else if (input.value.trim().length > 40) {
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El correo debe tener menos de 40 caracteres");
            } else if (input.value.includes("@") === false || input.value.includes(".") === false ){
                quitarError(input);
                formularioValido = false;
                input.style.border = "2px solid red";
                mostrarError(input, "El correo es invalido");
            } else {
                input.style.border = "";
                quitarError(input);
            };
        };

        if (formularioValido){
            formulario.submit();
        }
    });
}

function mostrarError(input, mensaje) {

    input.classList.add("input-error");
    let small = document.createElement("small");
    small.classList.add("mensaje-error");
    small.textContent = mensaje;
    input.parentElement.appendChild(small);
}

function quitarError(input) {
    input.classList.remove("input-error");
    const error = input.parentElement.querySelector(".mensaje-error");
    if (error) {
        error.remove();
    }
}