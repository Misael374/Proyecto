const arevaStory = {

start: {
    text: "Bernardo Arevalo: ¿Te sientes incómod@ hablando conmigo?",
    options: [
        { text: "Sí, un poco.", points: -1, next: "gobernarBelice" },
        { text: "No, ¿por qué?", points: 2, next: "gobernarBelice" },
        { text: "Depende… ¿me vas a gobernar?", points: 0, next: "gobernarBelice" }
    ]
},

gobernarBelice: {
    text: "Bernardo Arevalo: Quiero gobernar Belice algún día.",
    options: [
        { text: "Eso es ambicioso.", points: 1, next: "nadieHabla" },
        { text: "Eso suena peligroso.", points: -2, next: "nadieHabla" }
    ]
},

nadieHabla: {
    text: "Bernardo Arevalo: Nadie me habla porque soy demasiado importante.",
    options: [
        { text: "Yo sí te hablaría.", points: 2, next: "tacosBanano" },
        { text: "Tal vez es tu actitud.", points: -2, next: "tacosBanano" }
    ]
},

tacosBanano: {
    text: "Bernardo Arevalo: Vamos por tacos de banano. Receta secreta presidencial.",
    options: [
        { text: "Acepto.", points: 2, next: "casaTemu" },
        { text: "Suena sospechoso.", points: -1, next: "casaTemu" }
    ]
},

casaTemu: {
    text: "Bernardo Arevalo: Te invito a la Casa Blanca de Temu.",
    options: [
        { text: "Vamos.", points: 1, next: "queTanBien" },
        { text: "Eso no existe.", points: -1, next: "queTanBien" }
    ]
},

queTanBien: {
    text: "Bernardo Arevalo: ¿Qué tan bien te caigo?",
    options: [
        { text: "Me caes muy bien.", points: 3, next: "aliensExisten" },
        { text: "Normal.", points: 0, next: "aliensExisten" },
        { text: "No mucho.", points: -3, next: "aliensExisten" }
    ]
},

aliensExisten: {
    text: "Bernardo Arevalo: Los aliens existen.",
    options: [
        { text: "Lo sabía.", points: 2, next: "creesAliens" },
        { text: "Estás loco.", points: -3, next: "creesAliens" }
    ]
},

creesAliens: {
    text: "Bernardo Arevalo: ¿Tú crees en los aliens?",
    options: [
        { text: "Sí.", points: 2, next: "miraRaro" },
        { text: "No.", points: -2, next: "miraRaro" }
    ]
},

miraRaro: {
    text: "Bernardo Arevalo te mira raro por unos segundos...",
    options: [
        { text: "¿Qué pasa?", points: 0, next: "evaluacion" },
        { text: "Me estás asustando.", points: -1, next: "evaluacion" }
    ]
},

// 🔎 Punto donde el engine decide la ruta


evaluacion: {
    specialCheck: true
},

// 🟢 RUTA NORMAL
rutaNormalStart: {
    text: "Bernardo Arevalo: Te invito a más tacos de banano.",
    options: [
        { text: "Acepto.", points: 1, next: "pianoGuitarra" },
        { text: "Otra vez tacos...", points: -1, next: "pianoGuitarra" }
    ]
},

pianoGuitarra: {
    text: "Bernardo Arevalo: Sé tocar piano y guitarra al mismo tiempo mientras vuelo.",
    options: [
        { text: "Eso es increíble.", points: 2, next: "padreConfesion" },
        { text: "Eso es imposible.", points: -2, next: "padreConfesion" }
    ]
},

padreConfesion: {
    text: "Bernardo Arevalo: Jamás alcanzaré a mi papá...",
    options: [
        { text: "Sí puedes.", points: 3, next: "emocional" },
        { text: "Tal vez no necesitas hacerlo.", points: 1, next: "emocional" },
        { text: "Probablemente no.", points: -3, next: "emocional" }
    ]
},

emocional: {
    text: "Bernardo Arevalo se pone emocional por primera vez.",
    options: [
        { text: "Estoy contigo.", points: 2, next: "cenaFormal" },
        { text: "No exageres.", points: -2, next: "cenaFormal" }
    ]
},

cenaFormal: {
    text: "Bernardo Arevalo: ¿Te quedarías conmigo aunque pierda el poder?",
    options: [
        { text: "Sí.", points: 3, next: "noviazgoDecision" },
        { text: "Depende.", points: -1, next: "noviazgoDecision" }
    ]
},

noviazgoDecision: {
    text: "Bernardo Arevalo: ¿Quieres ser mi novi@?",
    options: [
        { text: "Sí.", points: 4, next: "aceptadoFinal" },
        { text: "No.", points: -4, next: "rechazo1" },
        { text: "Necesito tiempo.", points: -1, next: "rechazo1" }
    ]
},

// 🔸 FINAL NORMAL
aceptadoFinal: {
    text: "Bernardo Arevalo sonríe. Dice que ahora gobiernan juntos el imperio bananero.",
    options: [
        { text: "Tomarse foto con tacos.", points: 0, ending: "finalNormalAreva" },
        { text: "Prometer lealtad eterna.", points: 0, ending: "finalNormalAreva" }
    ]
},

// 🔸 RECHAZO
rechazo1: {
    text: "Bernardo Arevalo se queda en silencio...",
    options: [
        { text: "¿Estás bien?", points: 0, next: "rechazo2" },
        { text: "Era una broma.", points: -1, next: "rechazo2" }
    ]
},

rechazo2: {
    text: "Bernardo Arevalo responde seco. Luego te bloquea.",
    options: [
        { text: "Intentar escribirle.", points: -1, next: "rechazo3" },
        { text: "Aceptar la decisión.", points: 0, next: "rechazo3" }
    ]
},

rechazo3: {
    text: "Vuelve diciendo que todo fue una prueba.",
    options: [
        { text: "¿Una prueba?", points: 0, ending: "finalRechazoAreva" },
        { text: "No juego a eso.", points: -2, ending: "finalRechazoAreva" }
    ]
},

finalRechazoAreva: {
    text: "Te bloquea completamente.",
    options: [
    ]
},
// ================= 🔴 RUTA MALA =================

darkPathStart: {
    text: "Bernardo Arevalo: ¿Quieres saber un secreto real?",
    options: [
        { text: "Sí, dime.", points: -1, next: "secretoMexico1" },
        { text: "No me interesa.", points: -2, next: "secretoMexico1" }
    ]
},

secretoMexico1: {
    text: "Bernardo Arevalo: México gobernará toda Centroamérica. No es teoría. Es plan.",
    options: [
        { text: "Eso es imposible.", points: -2, next: "secretoMexico2" },
        { text: "Sigue hablando.", points: -1, next: "secretoMexico2" }
    ]
},

secretoMexico2: {
    text: "Bernardo Arevalo: Los aliens fueron descubiertos. La guerra no será humana. Será global.",
    options: [
        { text: "Estás delirando.", points: -2, next: "sukunaInfo" },
        { text: "¿Quién intenta detenerlo?", points: 0, next: "sukunaInfo" }
    ]
},

sukunaInfo: {
    text: "Bernardo Arevalo: Sukuna intenta evitar el fin. Pero necesita aliados.",
    options: [
        { text: "Estoy con Sukuna.", points: -1, next: "eleccionBando" },
        { text: "Estoy con México.", points: -3, next: "eleccionBando" },
        { text: "Quiero escapar.", points: -2, next: "eleccionBando" },
        { text: "Revelaré el secreto.", points: -4, next: "eleccionBando" },
        { text: "Seré neutral.", points: -1, next: "eleccionBando" }
    ]
},

eleccionBando: {
    text: "Bernardo Arevalo te mira con decepción.",
    options: [
        { text: "No confío en ti.", points: -3, next: "persecucion1" },
        { text: "Déjame fuera de esto.", points: -2, next: "persecucion1" }
    ]
},

persecucion1: {
    text: "Bernardo Arevalo empieza a perseguirte con su gente.",
    options: [
        { text: "Correr.", points: -1, next: "vigilancia1" },
        { text: "Enfrentarla.", points: -3, next: "vigilancia1" }
    ]
},

vigilancia1: {
    text: "Sientes que te vigilan constantemente.",
    options: [
        { text: "Esto ya es demasiado.", points: -2, next: "respuestasSecas1" },
        { text: "Están paranoicos.", points: -1, next: "respuestasSecas1" }
    ]
},

respuestasSecas1: {
    text: "Bernardo Arevalo responde seco. Frío. Distante.",
    options: [
        { text: "Déjame en paz.", points: -2, next: "respuestasSecas2" },
        { text: "No quiero problemas.", points: -1, next: "respuestasSecas2" }
    ]
},

respuestasSecas2: {
    text: "Bernardo Arevalo: Ya es tarde.",
    options: [
        { text: "¡Déjame en paz!", points: -2, next: "paranoia1" },
        { text: "Esto no es real.", points: -1, next: "paranoia1" }
    ]
},

paranoia1: {
    text: "Empiezas a sentir que te escuchan incluso cuando estás solo.",
    options: [
        { text: "Estoy perdiendo la cabeza.", points: -1, next: "poderDescubre" },
        { text: "No pueden controlarme.", points: -2, next: "poderDescubre" }
    ]
},

poderDescubre: {
    text: "Descubres que puedes mover objetos con la mente.",
    options: [
        { text: "Esto es real.", points: -1, next: "pierdeControl" },
        { text: "No puede ser.", points: -1, next: "pierdeControl" }
    ]
},

pierdeControl: {
    text: "Pierdes el control. Algo explota cerca.",
    options: [
        { text: "Fue un accidente.", points: -1, next: "captura1" },
        { text: "No quise hacerlo.", points: -1, next: "captura1" }
    ]
},

captura1: {
    text: "Te capturan. Juicio político secreto.",
    options: [
        { text: "Soy inocente.", points: 0, next: "finalMaloAreva" },
        { text: "Fue Areva.....", points: -1, next: "finalMaloAreva" }
    ]
},

finalMaloAreva: {
    text: "Te culpan del caos alienígena.",
    ending: "finalMaloAreva"
},

// ================= 🟡 RUTA EXCELENTE =================

rutaExitosaStart: {
    text: "Tú: Te invito yo a tacos de banano.",
    options: [
        { text: "Invitar formalmente.", points: 1, next: "sorprendida1" },
        { text: "Decirlo casual.", points: 0, next: "sorprendida1" }
    ]
},

sorprendida1: {
    text: "Bernardo Arevalo se sorprende.",
    options: [
        { text: "¿No te lo esperabas?", points: 1, next: "futbol1" },
        { text: "Ahora yo mando.", points: 0, next: "futbol1" }
    ]
},

futbol1: {
    text: "Juegan fútbol juntos.",
    options: [
        { text: "Ganar limpiamente.", points: 1, next: "carreteras1" },
        { text: "Dejarla ganar.", points: 0, next: "carreteras1" }
    ]
},

carreteras1: {
    text: "Construyen carreteras juntos.",
    options: [
        { text: "Planear estrategia.", points: 2, next: "confianza1" },
        { text: "Solo ayudar.", points: 1, next: "confianza1" }
    ]
},

confianza1: {
    text: "Bernardo Arevalo: Confío en ti.",
    options: [
        { text: "No te fallaré.", points: 2, next: "bunkerUbicacion" },
        { text: "Siempre.", points: 1, next: "bunkerUbicacion" }
    ]
},

bunkerUbicacion: {
    text: "Te comparte ubicación de un búnker.",
    options: [
        { text: "Ir al búnker.", points: 1, next: "desdeBunker" },
        { text: "Preguntar por qué.", points: 0, next: "desdeBunker" }
    ]
},

desdeBunker: {
    text: "Le escribes desde dentro del búnker.",
    options: [
        { text: "Confío en ti.", points: 2, next: "preguntaGuerra1" },
        { text: "¿Qué guerra viene?", points: 1, next: "preguntaGuerra1" }
    ]
},

preguntaGuerra1: {
    text: "Bernardo Arevalo evita responder.",
    options: [
        { text: "Cambiar de tema estratégicamente.", points: 1, next: "preguntaGuerra2" },
        { text: "Insistir directamente.", points: 2, next: "preguntaGuerra2" }
    ]
},

preguntaGuerra2: {
    text: "Bernardo Arevalo se quiebra.",
    options: [
        { text: "Dime la verdad.", points: 2, next: "revelacion1" },
        { text: "Estoy preparado.", points: 1, next: "revelacion1" }
    ]
},

revelacion1: {
    text: "Habrá guerra: aliens vs México.",
    options: [
        { text: "¿Qué es diferente esta vez?", points: 2, next: "heredero1" },
        { text: "¿Cómo lo sabes?", points: 1, next: "heredero1" }
    ]
},

heredero1: {
    text: "Tú eres el heredero del poder supremo. El enemigo es Don Pancho con el machete.",
    options: [
        { text: "Acepto mi destino.", points: 2, next: "pruebaPoder1" },
        { text: "Necesito pruebas.", points: 1, next: "pruebaPoder1" }
    ]
},

pruebaPoder1: {
    text: "Despiertas energía interna.",
    options: [
        { text: "Controlarla.", points: 2, next: "explosiones1" },
        { text: "Liberarla.", points: 1, next: "explosiones1" }
    ]
},

explosiones1: {
    text: "Se escuchan explosiones afuera.",
    options: [
        { text: "Quedarse en el búnker.", points: 1, next: "proteccionFinal" },
        { text: "Prepararse para salir.", points: 1, next: "proteccionFinal" }
    ]
},

proteccionFinal: {
    text: "Bernardo Arevalo promete protegerte y te nombra sucesor.",
    ending: "finalExcelenteAreva"
},

derrotaTotal: {
    ending: "derrota_Areva"
}
};