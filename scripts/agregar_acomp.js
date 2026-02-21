const agregar_acomp = document.getElementById("btn-add");

agregar_acomp.addEventListener("click", agregarAcompanante);

let contador = 0;

function agregarAcompanante() {
    contador++;

    const nuevo_acompanante = document.createElement("h2");
    nuevo_acompanante.textContent = "Acompañante " + contador;

    const divAcomp = document.createElement("div");
    divAcomp.classList.add("acompanante");

    const divNom = document.createElement("div");
    divNom.classList.add("form-group");
    const labelNom = document.createElement("label");
    labelNom.textContent = "Nombre";
    labelNom.htmlFor = "nombreAcomp" + contador;
    const inputNom = document.createElement("input");
    inputNom.classList.add("nombre");
    inputNom.type = "text"; inputNom.name = "nombreAcomp" + contador; inputNom.id = "nombreAcomp" + contador; inputNom.placeholder = "ej. Juan Bautista";
    divNom.appendChild(labelNom); divNom.appendChild(inputNom);

    const divApe = document.createElement("div");
    divApe.classList.add("form-group");
    const labelApe = document.createElement("label");
    labelApe.textContent = "Apellido";
    labelApe.htmlFor = "apellidoAcomp" + contador;
    const inputApe = document.createElement("input");
    inputApe.classList.add("apellido");
    inputApe.type = "text"; inputApe.name = "apellidoAcomp" + contador; inputApe.id = "apellidoAcomp" + contador; inputApe.placeholder = "ej. Navarta Suárez";
    divApe.appendChild(labelApe); divApe.appendChild(inputApe);

    const divDNI = document.createElement("div");
    divDNI.classList.add("form-group");
    const labelDNI = document.createElement("label");
    labelDNI.textContent = "DNI";
    labelDNI.htmlFor = "DNIAcomp" + contador;
    const inputDNI = document.createElement("input");
    inputDNI.classList.add("dni");
    inputDNI.type = "text"; inputDNI.name = "DNIAcomp" + contador; inputDNI.id = "DNIAcomp" + contador; inputDNI.placeholder = "ej. 43839021";
    divDNI.appendChild(labelDNI); divDNI.appendChild(inputDNI);

    const divfechaNac = document.createElement("div");
    divfechaNac.classList.add("form-group");
    const labelfechaNac = document.createElement("label");
    labelfechaNac.textContent = "Fecha de Nacimiento";
    labelfechaNac.htmlFor = "fechaNacAcomp" + contador;
    const inputfechaNac = document.createElement("input");
    inputfechaNac.classList.add("fechaNacimiento");
    inputfechaNac.type = "date"; inputfechaNac.name = "fechaNacAcomp" + contador; inputfechaNac.id = "fechaNacAcomp" + contador;
    divfechaNac.appendChild(labelfechaNac); divfechaNac.appendChild(inputfechaNac);

    const btn_rem = document.createElement("button");
    btn_rem.classList.add("btn");
    btn_rem.id = "btn_rem"; btn_rem.type = "button";
    btn_rem.textContent = "Eliminar Acompañante " + contador;
    btn_rem.addEventListener("click", () => {
        divAcomp.remove();
    });

    divAcomp.appendChild(nuevo_acompanante); divAcomp.appendChild(btn_rem); divAcomp.appendChild(divNom); divAcomp.appendChild(divApe); divAcomp.appendChild(divDNI); divAcomp.appendChild(divfechaNac);
    document.getElementById("acompanantes").appendChild(divAcomp);
}