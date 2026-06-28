/*==================================================
    BODYMETRICS PRO V2
    Desarrollado por:
    Cristian Camilo González Cortés

    Informática y Convergencia Tecnológica
===================================================*/

/*=========================================
        VARIABLES DEL DOM
=========================================*/

const nombre = document.getElementById("nombre");
const edad = document.getElementById("edad");
const sexo = document.getElementById("sexo");

const peso = document.getElementById("peso");
const estatura = document.getElementById("estatura");

const cuello = document.getElementById("cuello");
const cintura = document.getElementById("cintura");
const cadera = document.getElementById("cadera");

const actividad = document.getElementById("actividad");
const objetivo = document.getElementById("objetivo");
const sueno = document.getElementById("sueno");

const grupoCadera = document.getElementById("grupoCadera");

const botonCalcular = document.getElementById("calcular");

/*=========================================
        RESULTADOS
=========================================*/

const panelResultado = document.getElementById("resultado");

const imcResultado = document.getElementById("imcResultado");
const grasaResultado = document.getElementById("grasaResultado");
const bmrResultado = document.getElementById("bmrResultado");

const caloriasResultado = document.getElementById("caloriasResultado");
const aguaResultado = document.getElementById("aguaResultado");
const proteinaResultado = document.getElementById("proteinaResultado");

const imcDiagnostico = document.getElementById("imcDiagnostico");
const grasaDiagnostico = document.getElementById("grasaDiagnostico");


const barraIMC = document.getElementById("barraIMC");
const barraGrasa = document.getElementById("barraGrasa");

const listaRecomendaciones = document.getElementById("listaRecomendaciones");

/*=========================================
        EVENTOS
=========================================*/

window.addEventListener("load", iniciarAplicacion);

sexo.addEventListener("change", mostrarCadera);

botonCalcular.addEventListener("click", calcularTodo);

/*=========================================
        INICIAR
=========================================*/

function iniciarAplicacion(){

    mostrarCadera();

}

/*=========================================
        MOSTRAR CAMPO CADERA
=========================================*/

function mostrarCadera(){

    if(sexo.value === "Hombre"){

        grupoCadera.style.display = "none";

    }else{

        grupoCadera.style.display = "block";

    }

}

/*=========================================
        VALIDACIÓN
=========================================*/

function validarFormulario(){

    if(nombre.value.trim() === ""){

        alert("BodyMetrics Pro dice:\n\nIngrese el nombre.");

        return false;

    }

    if(edad.value === ""){

        alert("BodyMetrics Pro dice:\n\nIngrese la edad.");

        return false;

    }

    if(peso.value === ""){

        alert("BodyMetrics Pro dice:\n\nIngrese el peso.");

        return false;

    }

    if(estatura.value === ""){

        alert("BodyMetrics Pro dice:\n\nIngrese la estatura.");

        return false;

    }

    if(cuello.value === ""){

        alert("BodyMetrics Pro dice:\n\nIngrese el cuello.");

        return false;

    }

    if(cintura.value === ""){

        alert("BodyMetrics Pro dice:\n\nIngrese la cintura.");

        return false;

    }

    if(sexo.value === "Mujer"){

        if(cadera.value === ""){

            alert("BodyMetrics Pro dice:\n\nIngrese la cadera.");

            return false;

        }

    }

    return true;

}

/*=========================================
        FUNCIÓN PRINCIPAL
=========================================*/

function calcularTodo(){

    if(!validarFormulario()){

        return;

    }

    const datos = obtenerDatos();

    mostrarResultadosBasicos(datos);

    mostrarResultadosAvanzados(datos);

    actualizarDashboard(datos);

    panelResultado.style.display = "block";

    panelResultado.scrollIntoView({

        behavior:"smooth"

    });

}

/*=========================================
        OBTENER DATOS
=========================================*/

function obtenerDatos(){

    return{

        nombre: nombre.value,

        edad: Number(edad.value),

        sexo: sexo.value,

        peso: Number(peso.value),

        estatura: Number(estatura.value),

        cuello: Number(cuello.value),

        cintura: Number(cintura.value),

        cadera: Number(cadera.value),

        actividad: actividad.value,

        objetivo: objetivo.value,

        sueno: Number(sueno.value)

    };

}
/*=========================================
        IMC
=========================================*/

function calcularIMC(datos){

    const altura = datos.estatura / 100;

    return datos.peso / (altura * altura);

}

/*=========================================
        DIAGNÓSTICO IMC
=========================================*/

function diagnosticoIMC(imc){

    if(imc < 18.5){

        return "Bajo peso";

    }

    else if(imc < 25){

        return "Peso normal";

    }

    else if(imc < 30){

        return "Sobrepeso";

    }

    else if(imc < 35){

        return "Obesidad I";

    }

    else if(imc < 40){

        return "Obesidad II";

    }

    return "Obesidad III";

}

/*=========================================
        PESO IDEAL
=========================================*/

function pesoIdeal(datos){

    const altura = datos.estatura;

    if(datos.sexo === "Hombre"){

        return altura - 100 - ((altura - 150) / 4);

    }

    return altura - 100 - ((altura - 150) / 2.5);

}

/*=========================================
        AGUA RECOMENDADA
=========================================*/

function calcularAgua(datos){

    return (datos.peso * 35) / 1000;

}

/*=========================================
        PROTEÍNA
=========================================*/

function calcularProteina(datos){

    switch(datos.objetivo){

        case "Perder grasa":

            return datos.peso * 2;

        case "Mantener peso":

            return datos.peso * 1.5;

        case "Ganar masa muscular":

            return datos.peso * 2.2;

    }

}

/*=========================================
        MOSTRAR PRIMEROS RESULTADOS
=========================================*/

function mostrarResultadosBasicos(datos){

    const imc = calcularIMC(datos);

    const agua = calcularAgua(datos);

    const proteina = calcularProteina(datos);

    const ideal = pesoIdeal(datos);

    imcResultado.textContent = imc.toFixed(1);

    aguaResultado.textContent = agua.toFixed(1);

    proteinaResultado.textContent = proteina.toFixed(0);

    imcDiagnostico.textContent = diagnosticoIMC(imc);

    console.log("Peso ideal:", ideal.toFixed(1),"kg");

}
/*=========================================
        METABOLISMO BASAL (BMR)
=========================================*/

function calcularBMR(datos){

    if(datos.sexo === "Hombre"){

        return (10 * datos.peso) +
               (6.25 * datos.estatura) -
               (5 * datos.edad) + 5;

    }

    return (10 * datos.peso) +
           (6.25 * datos.estatura) -
           (5 * datos.edad) - 161;

}

/*=========================================
        CALORÍAS DE MANTENIMIENTO
=========================================*/

function calcularCalorias(datos,bmr){

    let factor = 1.2;

    switch(datos.actividad){

        case "Sedentario":

            factor = 1.2;
            break;

        case "Ligero":

            factor = 1.375;
            break;

        case "Moderado":

            factor = 1.55;
            break;

        case "Activo":

            factor = 1.725;
            break;

        case "Muy activo":

            factor = 1.9;
            break;

    }

    return bmr * factor;

}

/*=========================================
        PORCENTAJE DE GRASA (US NAVY)
=========================================*/

function calcularGrasa(datos){

    let grasa;

    if(datos.sexo === "Hombre"){

        grasa =

        495 /

        (

        1.0324 -

        0.19077 *

        Math.log10(datos.cintura - datos.cuello)

        +

        0.15456 *

        Math.log10(datos.estatura)

        )

        - 450;

    }

    else{

        grasa =

        495 /

        (

        1.29579 -

        0.35004 *

        Math.log10(

            datos.cintura +

            datos.cadera -

            datos.cuello

        )

        +

        0.22100 *

        Math.log10(datos.estatura)

        )

        - 450;

    }

    return grasa;

}

/*=========================================
        DIAGNÓSTICO DE GRASA
=========================================*/

function diagnosticoGrasa(grasa){

    if(grasa < 10){

        return "Muy baja";

    }

    else if(grasa < 20){

        return "Fitness";

    }

    else if(grasa < 25){

        return "Normal";

    }

    else if(grasa < 30){

        return "Alta";

    }

    return "Obesidad";

}

/*=========================================
        MOSTRAR RESULTADOS AVANZADOS
=========================================*/

function mostrarResultadosAvanzados(datos){

    const grasa = calcularGrasa(datos);

    const bmr = calcularBMR(datos);

    const calorias = calcularCalorias(datos,bmr);

    grasaResultado.textContent =
        grasa.toFixed(1) + "%";

    grasaDiagnostico.textContent =
        diagnosticoGrasa(grasa);

    bmrResultado.textContent =
        bmr.toFixed(0);

    caloriasResultado.textContent =
        calorias.toFixed(0);

}
/*=========================================
        ACTUALIZAR BARRAS
=========================================*/

function actualizarBarras(imc, grasa){

    // IMC (máximo visual 40)
    let porcentajeIMC = (imc / 40) * 100;

    if(porcentajeIMC > 100){

        porcentajeIMC = 100;

    }

    barraIMC.style.width = porcentajeIMC + "%";

    barraIMC.textContent = imc.toFixed(1);

    // Grasa (máximo visual 40%)

    let porcentajeGrasa = (grasa / 40) * 100;

    if(porcentajeGrasa > 100){

        porcentajeGrasa = 100;

    }

    barraGrasa.style.width = porcentajeGrasa + "%";

    barraGrasa.textContent = grasa.toFixed(1) + "%";

}

/*=========================================
        COLORES DEL IMC
=========================================*/

function colorearIMC(imc){

    barraIMC.className = "progress-bar";

    if(imc < 18.5){

        barraIMC.classList.add("bg-info");

    }

    else if(imc < 25){

        barraIMC.classList.add("bg-success");

    }

    else if(imc < 30){

        barraIMC.classList.add("bg-warning");

    }

    else{

        barraIMC.classList.add("bg-danger");

    }

}

/*=========================================
        COLORES GRASA
=========================================*/

function colorearGrasa(grasa){

    barraGrasa.className = "progress-bar";

    if(grasa < 10){

        barraGrasa.classList.add("bg-info");

    }

    else if(grasa < 20){

        barraGrasa.classList.add("bg-success");

    }

    else if(grasa < 25){

        barraGrasa.classList.add("bg-warning");

    }

    else{

        barraGrasa.classList.add("bg-danger");

    }

}

/*=========================================
        RECOMENDACIONES
=========================================*/

function generarRecomendaciones(datos, imc, grasa){

    listaRecomendaciones.innerHTML = "";

    let recomendaciones = [];

    if(imc < 18.5){

        recomendaciones.push("Aumentar el consumo calórico de forma saludable.");

    }

    if(imc >= 25){

        recomendaciones.push("Incrementar la actividad física semanal.");

    }

    if(grasa > 25){

        recomendaciones.push("Reducir alimentos ultraprocesados y azúcares.");

    }

    if(datos.sueno < 7){

        recomendaciones.push("Dormir al menos 7-8 horas por noche.");

    }

    if(datos.objetivo === "Ganar masa muscular"){

        recomendaciones.push("Realizar entrenamiento de fuerza de 3 a 5 veces por semana.");

        recomendaciones.push("Distribuir la proteína en todas las comidas.");

    }

    if(datos.objetivo === "Perder grasa"){

        recomendaciones.push("Mantener un déficit calórico moderado.");

    }

    recomendaciones.push("Mantener una hidratación adecuada.");

    recomendaciones.push("Realizar controles periódicos de composición corporal.");

    recomendaciones.forEach(function(texto){

        const li = document.createElement("li");

        li.textContent = texto;

        listaRecomendaciones.appendChild(li);

    });

}

/*=========================================
        ACTUALIZAR DASHBOARD
=========================================*/

function actualizarDashboard(datos){

    const imc = calcularIMC(datos);

    const grasa = calcularGrasa(datos);

    actualizarBarras(imc, grasa);

    colorearIMC(imc);

    colorearGrasa(grasa);

    generarRecomendaciones(datos, imc, grasa);

}
//const fecha = new Date();

//document.getElementById("fecha").textContent =
//fecha.toLocaleString();
/*=========================================
        PDF BODYMETRICS
=========================================*/

document.getElementById("btnPDF").addEventListener("click", generarPDF);
//==============================================
// CONVERTIR IMAGEN A BASE64
//==============================================

function cargarLogo(url) {

    return new Promise((resolve, reject) => {

        const img = new Image();

        img.crossOrigin = "Anonymous";

        img.onload = function () {

            const canvas = document.createElement("canvas");

            canvas.width = this.width;
            canvas.height = this.height;

            const ctx = canvas.getContext("2d");

            ctx.drawImage(this, 0, 0);

            resolve(canvas.toDataURL("image/png"));

        };

        img.onerror = reject;

        img.src = url;

    });

}
//==========================================
// DIBUJAR BARRA DE PROGRESO
//==========================================

function dibujarBarra(doc, x, y, ancho, alto, porcentaje, color){

    // Limitar porcentaje entre 0 y 100
    porcentaje = Math.max(0, Math.min(100, porcentaje));

    // Fondo gris
    doc.setFillColor(230,230,230);
    doc.roundedRect(x, y, ancho, alto, 2, 2, "F");

    // Barra de color
    doc.setFillColor(color[0], color[1], color[2]);
    doc.roundedRect(
        x,
        y,
        (ancho * porcentaje) / 100,
        alto,
        2,
        2,
        "F"
    );

}
function colorDiagnostico(texto){

    texto = String(texto).toLowerCase();

    if(
        texto.includes("normal") ||
        texto.includes("saludable") ||
        texto.includes("adecuado")
    ){
        return [39,174,96]; // Verde
    }

    if(
        texto.includes("sobrepeso") ||
        texto.includes("leve") ||
        texto.includes("riesgo")
    ){
        return [243,156,18]; // Amarillo
    }

    if(
        texto.includes("obesidad") ||
        texto.includes("alto") ||
        texto.includes("muy alto")
    ){
        return [231,76,60]; // Rojo
    }

    return [70,70,70]; // Gris
}
 async function generarPDF() {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF("p", "mm", "a4");

    //==========================================
    // CARGAR LOGO
    //==========================================

    const logo = await cargarLogo("assets/logo.png");

    //==========================================
    // DATOS DEL PACIENTE
    //==========================================

    const nombre = document.getElementById("nombre").value || "No registrado";
    const edad = document.getElementById("edad").value || "-";
    const sexo = document.getElementById("sexo").value || "-";

    const peso = document.getElementById("peso").value || "-";
    const estatura = document.getElementById("estatura").value || "-";
    const actividad = document.getElementById("actividad").value || "-";
    const objetivo = document.getElementById("objetivo").value || "-";
    const sueno = document.getElementById("sueno").value || "-";

    //==========================================
    // RESULTADOS
    //==========================================

    const imc = document.getElementById("imcResultado").textContent;
    const imcDiag = document.getElementById("imcDiagnostico").textContent;

    const grasa = document.getElementById("grasaResultado").textContent;
    const grasaDiag = document.getElementById("grasaDiagnostico").textContent;

    const bmr = document.getElementById("bmrResultado").textContent;
    const calorias = document.getElementById("caloriasResultado").textContent;
    const agua = document.getElementById("aguaResultado").textContent;
    const proteina = document.getElementById("proteinaResultado").textContent;

    const imcValor = parseFloat(imc) || 0;
    const grasaValor = parseFloat(grasa) || 0;
    const aguaValor = parseFloat(agua) || 0;

    //==========================================
    // ENCABEZADO
    //==========================================

    doc.setFillColor(21,101,192);
    doc.rect(0,0,210,35,"F");

    doc.addImage(logo,"PNG",10,5,22,22);

    doc.setTextColor(255,255,255);
    doc.setFont("helvetica","bold");
    doc.setFontSize(22);
    doc.text("BODYMETRICS PRO",40,15);

    doc.setFontSize(11);
    doc.text("Informe Profesional de Evaluación Corporal",40,22);
    doc.text(new Date().toLocaleString(),40,29);

    doc.setTextColor(0,0,0);

    //==========================================
    // DATOS DEL PACIENTE
    //==========================================

    doc.setFillColor(235,242,252);
    doc.roundedRect(10,42,190,42,2,2,"F");

    doc.setFont("helvetica","bold");
    doc.setFontSize(16);
    doc.text("DATOS DEL PACIENTE",15,50);

    doc.setFont("helvetica","normal");
    doc.setFontSize(11);

    doc.text("Nombre:",15,60);
    doc.text(nombre,50,60);

    doc.text("Edad:",15,68);
    doc.text(edad + " años",50,68);

    doc.text("Sexo:",15,76);
    doc.text(sexo,50,76);

    doc.text("Peso:",110,60);
    doc.text(peso + " kg",145,60);

    doc.text("Estatura:",110,68);
    doc.text(estatura + " cm",145,68);

    doc.text("Actividad:",110,76);
    doc.text(actividad,145,76);

    //==========================================
    // TABLA DE RESULTADOS
    //==========================================

    doc.autoTable({

        startY:95,

        theme:"grid",

        head:[
            ["Indicador","Resultado","Diagnóstico"]
        ],

        body:[
            ["IMC",imc,imcDiag],
            ["Grasa Corporal",grasa,grasaDiag],
            ["Metabolismo Basal",bmr+" kcal","Normal"],
            ["Calorías Diarias",calorias+" kcal","Objetivo: "+objetivo],
            ["Agua Recomendada",agua+" L","Sueño: "+sueno+" h"],
            ["Proteína",proteina+" g","Según peso corporal"]
        ],

        headStyles:{
            fillColor:[21,101,192],
            halign:"center",
            fontStyle:"bold"
        },

        styles:{
            fontSize:10,
            cellPadding:4
        },

        didParseCell:function(data){

            if(data.section==="body" && data.column.index===2){

                const color = colorDiagnostico(data.cell.raw);

                data.cell.styles.textColor = color;
                data.cell.styles.fontStyle = "bold";

            }

        }

    });

    // Posición inicial para seguir dibujando

    let y = doc.lastAutoTable.finalY + 12;
        //==========================================
    // INDICADORES VISUALES
    //==========================================

    doc.setFont("helvetica","bold");
    doc.setFontSize(15);
    doc.text("INDICADORES VISUALES",15,y);

    y += 12;

    // IMC

    doc.setFont("helvetica","normal");
    doc.setFontSize(11);

    doc.text("IMC",15,y);

    dibujarBarra(
        doc,
        45,
        y-4,
        120,
        6,
        (imcValor/40)*100,
        [52,152,219]
    );

    doc.text(imcValor.toFixed(1),170,y);

    y += 15;

    // GRASA

    doc.text("Grasa",15,y);

    dibujarBarra(
        doc,
        45,
        y-4,
        120,
        6,
        grasaValor,
        [241,196,15]
    );

    doc.text(grasaValor+"%",170,y);

    y += 15;

    // AGUA

    doc.text("Agua",15,y);

    dibujarBarra(
        doc,
        45,
        y-4,
        120,
        6,
        aguaValor*10,
        [52,152,219]
    );

    doc.text(aguaValor+" L",170,y);

    y += 10;

    //==========================================
    // RECOMENDACIONES
    //==========================================

    doc.setFillColor(21,101,192);
    doc.roundedRect(10,y,190,12,2,2,"F");

    doc.setTextColor(255,255,255);
    doc.setFont("helvetica","bold");
    doc.setFontSize(14);
    doc.text("RECOMENDACIONES",15,y+8);

    y += 20;

    doc.setTextColor(0,0,0);
    doc.setFont("helvetica","normal");
    doc.setFontSize(11);

    const recomendaciones = document.querySelectorAll("#listaRecomendaciones li");

if(recomendaciones.length > 0){

    recomendaciones.forEach(item=>{


        doc.text("• " + item.textContent,18,y);

        y += 5;

    });

}
    else{

        doc.text("No existen recomendaciones.",18,y);

        y += 6;

    }

    y += 8;

    doc.setDrawColor(180);
    doc.line(15,y,195,y);

    y += 8;

    doc.setFont("helvetica","bold");
    doc.setFontSize(13);


        //==========================================
    // SEGUNDA PÁGINA
    //==========================================

    doc.addPage();

// Encabezado
doc.setFillColor(21,101,192);
doc.rect(0,0,210,25,"F");

// Logo
doc.addImage(logo, "PNG", 10, 3, 18, 18);

doc.setTextColor(255,255,255);
doc.setFont("helvetica","bold");
doc.setFontSize(18);
doc.text("INTERPRETACIÓN PROFESIONAL",35,12);

doc.setFont("helvetica","normal");
doc.setFontSize(10);
doc.text("BodyMetrics Pro",35,18);

doc.setTextColor(0,0,0);

//==========================================
// TARJETA DE INFORMACIÓN DEL PACIENTE
//==========================================

doc.setFillColor(245,248,252);
doc.roundedRect(12,30,186,28,3,3,"F");

doc.setDrawColor(21,101,192);
doc.roundedRect(12,30,186,28,3,3);

doc.setFont("helvetica","bold");
doc.setFontSize(12);
doc.text("INFORMACIÓN DEL PACIENTE",18,38);

doc.setFont("helvetica","normal");
doc.setFontSize(10);

// Columna izquierda
doc.text("Paciente:",18,46);
doc.text(nombre,42,46);

doc.text("Edad:",18,53);
doc.text(edad+" años",42,53);

// Columna derecha
doc.text("Objetivo:",110,46);
doc.text(objetivo,138,46);

doc.text("Actividad:",110,53);
doc.text(actividad,138,53);

let y2 = 70;

    // IMC
    doc.setFont("helvetica","bold");
    doc.setFontSize(15);
    doc.text("1. Índice de Masa Corporal",15,y2);

    y2 += 8;

    doc.setFont("helvetica","normal");
    doc.setFontSize(11);

    let textoIMC = "";

    if(imcValor < 18.5){
        textoIMC = `El paciente presenta un IMC de ${imc}, correspondiente a bajo peso. Se recomienda una valoración nutricional para favorecer una ganancia de peso saludable.`;
    }else if(imcValor < 25){
        textoIMC = `El paciente presenta un IMC de ${imc}, dentro del rango normal. Se recomienda mantener los hábitos actuales de alimentación y actividad física.`;
    }else if(imcValor < 30){
        textoIMC = `El paciente presenta un IMC de ${imc}, compatible con sobrepeso. Se recomienda un plan de alimentación con déficit calórico moderado y actividad física regular.`;
    }else{
        textoIMC = `El paciente presenta un IMC de ${imc}, compatible con obesidad. Se recomienda seguimiento por un profesional de la salud y un programa integral de control de peso.`;
    }

    doc.text(doc.splitTextToSize(textoIMC,180),15,y2);

    y2 += 30;

    // Grasa corporal
    doc.setFont("helvetica","bold");
    doc.setFontSize(15);
    doc.text("2. Grasa Corporal",15,y2);

    y2 += 8;

    doc.setFont("helvetica","normal");
    doc.setFontSize(11);

    doc.text(
        doc.splitTextToSize(
            `El porcentaje de grasa corporal obtenido es ${grasa}. Este valor debe interpretarse junto con el sexo, la edad y el nivel de actividad física del paciente.`,
            180
        ),
        15,
        y2
    );

    y2 += 28;

    // Metabolismo
    doc.setFont("helvetica","bold");
    doc.setFontSize(15);
    doc.text("3. Metabolismo Basal",15,y2);

    y2 += 8;

    doc.setFont("helvetica","normal");

    doc.text(
        doc.splitTextToSize(
            `El metabolismo basal estimado es de ${bmr} kcal por día. Este valor representa la energía mínima necesaria para mantener las funciones vitales en reposo.`,
            180
        ),
        15,
        y2
    );

    y2 += 28;

    // Hidratación
    doc.setFont("helvetica","bold");
    doc.setFontSize(15);
    doc.text("4. Hidratación",15,y2);

    y2 += 8;

    doc.setFont("helvetica","normal");

    doc.text(
        doc.splitTextToSize(
            `La recomendación diaria es consumir aproximadamente ${agua} litros de agua para favorecer un adecuado estado de hidratación.`,
            180
        ),
        15,
        y2
    );

    y2 += 25;

    // Proteína
    doc.setFont("helvetica","bold");
    doc.setFontSize(15);
    doc.text("5. Proteína",15,y2);

    y2 += 8;

    doc.setFont("helvetica","normal");

    doc.text(
        doc.splitTextToSize(
            `La ingesta recomendada es de ${proteina} gramos diarios para favorecer el mantenimiento y desarrollo de la masa muscular.`,
            180
        ),
        15,
        y2
    );

    y2 += 28;

    // Conclusión
    doc.setDrawColor(21,101,192);
    doc.line(15,y2,195,y2);

    y2 += 10;

    doc.setFont("helvetica","bold");
    doc.setFontSize(15);
    doc.text("CONCLUSIÓN GENERAL",15,y2);

    y2 += 10;

    doc.setFont("helvetica","normal");
    doc.setFontSize(11);

    let conclusion = "";

    if(imcValor < 18.5){
        conclusion = "Se recomienda aumentar progresivamente la ingesta energética y realizar seguimiento nutricional para alcanzar un peso saludable.";
    }else if(imcValor < 25){
        conclusion = "El estado nutricional es adecuado. Se aconseja mantener los hábitos saludables actuales y realizar controles periódicos.";
    }else if(imcValor < 30){
        conclusion = "Se recomienda implementar estrategias para reducir el porcentaje de grasa corporal mediante alimentación equilibrada y ejercicio.";
    }else{
        conclusion = "Es recomendable iniciar un plan integral supervisado por profesionales de la salud para disminuir el riesgo de enfermedades metabólicas.";
    }

    doc.text(doc.splitTextToSize(conclusion,180),15,y2);
        //==========================================
    // PIE DE PÁGINA
    //==========================================

    const paginas = doc.internal.getNumberOfPages();

    for(let i = 1; i <= paginas; i++){

        doc.setPage(i);

        doc.setDrawColor(180);
        doc.line(15,285,195,285);

        doc.setFont("helvetica","normal");
        doc.setFontSize(9);
        doc.setTextColor(120);

        doc.text(
            "BodyMetrics Pro © 2026",
            15,
            291
        );

        doc.text(
            "Desarrollado por Cristian Camilo González Cortés",
            65,
            291
        );

        doc.text(
            "Página " + i + " de " + paginas,
            170,
            291
        );

    }

    //==========================================
    // GUARDAR PDF
    //==========================================

    doc.save("Informe_BodyMetrics_Pro.pdf");

}
function nuevaEvaluacion(){

     if(!confirm("¿Desea iniciar una nueva evaluación?")){

        return;

    }

    // Limpiar formulario
    document.getElementById("nombre").value = "";
    document.getElementById("edad").value = "";
    document.getElementById("sexo").selectedIndex = 0;

    document.getElementById("peso").value = "";
    document.getElementById("estatura").value = "";
    document.getElementById("actividad").selectedIndex = 0;

    document.getElementById("cuello").value = "";
    document.getElementById("cintura").value = "";
    document.getElementById("cadera").value = "";

    document.getElementById("objetivo").selectedIndex = 0;
    document.getElementById("sueno").value = "";

    // Ocultar resultados
    document.getElementById("resultado").style.display = "none";

    // Limpiar recomendaciones
    document.getElementById("listaRecomendaciones").innerHTML = "";

    // Reiniciar barras
    document.getElementById("barraIMC").style.width = "0%";
    document.getElementById("barraGrasa").style.width = "0%";

    // Subir al inicio
    document.getElementById("evaluacion").scrollIntoView({
    behavior: "smooth",
    block: "start"
});

document.getElementById("nombre").focus();

}