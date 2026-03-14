const form = document.getElementById("tripForm");

form.addEventListener("submit", manejarEnvio);


function mostrarError(mensaje){
let msg = document.getElementById("mensaje");
msg.textContent = mensaje;
msg.className = "error";
}

function mostrarExito(mensaje){
let msg = document.getElementById("mensaje");
msg.textContent = mensaje;
msg.className = "exito";
}


function calcularCostoTotal(transporte, alojamiento, comida, actividades, dias){

let costoAlojamiento = alojamiento * dias;
let costoComida = comida * dias;
let costoActividades = actividades * dias;

return transporte + costoAlojamiento + costoComida + costoActividades;
}


function clasificarViaje(costoTotal, dias){

let gastoDiario = costoTotal / dias;

if(gastoDiario < 50){
return "Económico";
}

if(gastoDiario < 150){
return "Moderado";
}

return "Lujoso";
}


function manejarEnvio(evento){

evento.preventDefault();

let destino = document.getElementById("destino").value.trim();
let dias = Number(document.getElementById("dias").value);
let presupuesto = Number(document.getElementById("presupuesto").value);
let transporte = Number(document.getElementById("transporte").value);
let alojamiento = Number(document.getElementById("alojamiento").value);
let comida = Number(document.getElementById("comida").value);
let actividades = Number(document.getElementById("actividades").value);


// VALIDAR CAMPOS VACÍOS

if(document.getElementById("dias").value === ""){
mostrarError("Por favor rellene este campo: días");
return;
}

if(document.getElementById("presupuesto").value === ""){
mostrarError("Por favor rellene este campo: presupuesto");
return;
}

if(document.getElementById("transporte").value === ""){
mostrarError("Por favor rellene este campo: transporte");
return;
}

if(document.getElementById("alojamiento").value === ""){
mostrarError("Por favor rellene este campo: alojamiento");
return;
}

if(document.getElementById("comida").value === ""){
mostrarError("Por favor rellene este campo: comida");
return;
}

if(document.getElementById("actividades").value === ""){
mostrarError("Por favor rellene este campo: actividades");
return;
}

if(destino === ""){
mostrarError("Por favor rellene este campo: destino");
return;
}


// VALIDACIONES NUMÉRICAS

if(dias <= 0){
mostrarError("Los días deben ser mayores a 0");
return;
}

if(presupuesto <= 0){
mostrarError("El presupuesto debe ser mayor a 0");
return;
}

if(transporte < 0 || alojamiento < 0 || comida < 0 || actividades < 0){
mostrarError("Los costos no pueden ser negativos");
return;
}


let costoTotal = calcularCostoTotal(transporte, alojamiento, comida, actividades, dias);

let categoria = clasificarViaje(costoTotal, dias);

let diferencia = presupuesto - costoTotal;

let resultado = document.getElementById("resultado");

let mensajePresupuesto;

if(diferencia >= 0){
mensajePresupuesto = "Te sobra $" + diferencia;
}else{
mensajePresupuesto = "Te faltan $" + Math.abs(diferencia);
}

resultado.innerHTML = `
<h2>Viaje a ${destino}</h2>
<p>Días: ${dias}</p>
<p>Costo total: $${costoTotal}</p>
<p>${mensajePresupuesto}</p>
<p>Categoría del viaje: ${categoria}</p>
`;

mostrarExito("Cálculo realizado correctamente");

evento.target.reset();

}


