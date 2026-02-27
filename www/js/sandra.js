const sandraStory = {

start: {
    text: "Sandra Torres: ¿Te sorprende que te hable?",
    options: [
        { text: "Un poco, sí.", points: 1, next: "mejorDelMundo" },
        { text: "No tanto.", points: 0, next: "mejorDelMundo" },
        { text: "La verdad sí.", points: -1, next: "mejorDelMundo" }
    ]
},

mejorDelMundo: {
    text: "Sandra Torres: Soy la mejor. Algún día gobernaré el mundo.",
    options: [
        { text: "Eso suena ambicioso.", points: 1, next: "planGobernar" },
        { text: "Eso suena imposible.", points: -2, next: "planGobernar" }
    ]
},

planGobernar: {
    text: "Sandra Torres: Tengo un plan maestro para gobernar.",
    options: [
        { text: "Quiero escucharlo.", points: 2, next: "entrevistaInvitacion" },
        { text: "Eso da miedo.", points: -1, next: "entrevistaInvitacion" }
    ]
},

entrevistaInvitacion: {
    text: "Sandra Torres: Te invito a una entrevista exclusiva.",
    options: [
        { text: "Acepto.", points: 1, next: "entrevistaRobada" },
        { text: "No confío.", points: -2, next: "entrevistaRobada" }
    ]
},

entrevistaRobada: {
    text: "Sandra Torres: Me robaron la entrevista. Seguro fue el presidente.",
    options: [
        { text: "Qué injusto.", points: 1, next: "amaGatos" },
        { text: "Tal vez exageras.", points: -2, next: "amaGatos" }
    ]
},

amaGatos: {
    text: "Sandra Torres: Amo los gatos. Son más inteligentes que muchos humanos.",
    options: [
        { text: "Los gatos son geniales.", points: 1, next: "ceroDinero" },
        { text: "Prefiero perros.", points: -1, next: "ceroDinero" }
    ]
},

ceroDinero: {
    text: "Sandra Torres: Tengo 0 dólares… préstame.",
    options: [
        { text: "Te presto.", points: 2, next: "evaluacion" },
        { text: "No tengo.", points: -2, next: "evaluacion" }
    ]
},

// 🔎 DECISIÓN DE RUTA
evaluacion: {
    specialCheck: true
},

// ================= 🟢 RUTA NORMAL =================

rutaNormalStart: {
    text: "Sandra Torres: Te contrataré como mi asistente personal.",
    options: [
        { text: "Acepto escuchar más.", points: 1, next: "discusion1" },
        { text: "No me gusta cómo hablas.", points: -2, next: "discusion1" }
    ]
},

discusion1: {
    text: "Sandra Torres uwu : No es cierto.",
    options: [
        { text: "Es verdad.", points: 1, next: "respuestaSandra1" },
        { text: "No soporto eso.", points: -2, next: "respuestaSandra1" }
    ]
},

respuestaSandra1: {
    text: "Sandra Torres: Yo no te trato mal. Hasta te aprecio.",
    options: [
        { text: "¿En serio?", points: 1, next: "discusion2" },
        { text: "No parece.", points: -2, next: "discusion2" }
    ]
},

discusion2: {
    text: "Sandra Torres: Te doy empleo y oportunidades.",
    options: [
        { text: "Eso es cierto.", points: 2, next: "decisionAsistente" },
        { text: "No es suficiente.", points: -2, next: "decisionAsistente" }
    ]
},

decisionAsistente: {
    text: "Sandra Torres: Entonces dime… ¿sí o no serás mi asistente?",
    options: [
        { text: "Sí.", points: 3, next: "demandas1" },
        { text: "No.", points: -4, next: "rechazoFinal" }
    ]
},

// 🔴 RECHAZO
rechazoFinal: {
    text: "Sandra Torres: Grave error.",
    options: [
        { text: "¿Qué harás?", points: 0, ending: "finalRechazoSandra" },
        { text: "No me importa.", points: -2, ending: "finalRechazoSandra" }
    ]
},

finalRechazoSandra: {
    text: "Sandra Torres te metio preso y te saco todo el dinero.",
    options: [
    ]
},

// 🟢 CONTINÚA RUTA NORMAL
rutaNormalStart: {
    text: "Empiezan a demandar a todo el mundo. Incluso al presidente.",
    options: [
        { text: "Eso es extremo.", points: -1, next: "encarcelada" },
        { text: "Gran estrategia.", points: 2, next: "encarcelada" }
    ]
},

encarcelada: {
    text: "Sandra es encarcelada por abuso legal.",
    options: [
        { text: "La ayudaré.", points: 3, next: "presidenteTu" },
        { text: "Me alejo.", points: -3, next: "presidenteTu" }
    ]
},

presidenteTu: {
    text: "Por circunstancias inesperadas… te vuelves presidente de Guatemala.",
    options: [
        { text: "Usar poder para liberarla.", points: 2, next: "traicionFinal" },
        { text: "usar el poder para demandar a todos y liberarla.", points: -3, next: "traicionFinal" }
    ]
},

traicionFinal: {
    text: "Liberas a Sandra… pero ella te traiciona y toma la presidencia.",
    options: [
        { text: "Aceptar el cargo de vicepresidente.", points: 1, next: "agradecimientoFinal" },
        { text: "Reclamarle.", points: -2, next: "agradecimientoFinal" }
    ]
},

agradecimientoFinal: {
    text: "Sandra Torres: Gracias por todo. Ahora eres mi vicepresidente.",
    ending: "finalEsclavoSandra"
},

// 🔴 RUTA MALA – CAOS TOTAL

darkPathStart: {
    text: "Sandra baja la voz. 'Tengo un gusto raro… autos rápidos. Muy rápidos. Y no cualquiera puede saberlo.'",
    options: [
        { text: "No tiene nada de malo.", points: 1, next: "confesionAliens" },
        { text: "Eso suena sospechoso.", points: -2, next: "confesionAliens" }
    ]
},

confesionAliens: {
    text: "Sandra mira al cielo. 'También sospecho que los extraterrestres ya están en Guatemala.'",
    options: [
        { text: "Te creo.", points: 2, next: "regaloBoton" },
        { text: "Eso es ridículo.", points: -3, next: "regaloBoton" }
    ]
},

regaloBoton: {
    text: "Sandra te entrega una caja pequeña. Dentro hay un botón rojo brillante.",
    options: [
        { text: "¿Qué hace esto?", points: 0, next: "presionarBoton" },
        { text: "Lo presiono sin preguntar.", points: -2, next: "explosionPais" }
    ]
},

presionarBoton: {
    text: "Sandra sonríe. 'Confía en mí.'",
    options: [
        { text: "Lo presiono.", points: -1, next: "explosionPais" },
        { text: "Me niego.", points: -2, next: "explosionPais" }
    ]
},

explosionPais: {
    text: "PUM. Explosiones sacuden todo el país. Guatemala entra en caos total.",
    options: [
        { text: "¿Qué hiciste Sandra?", points: -2, next: "culpaSandra" },
        { text: "Intentar huir.", points: -1, next: "culpaSandra" }
    ]
},

culpaSandra: {
    text: "Sandra señala hacia ti. '¡Fue él! ¡Yo intenté detenerlo!'",
    options: [
        { text: "Defenderte.", points: -1, next: "tribunalSecreto" },
        { text: "Quedarte en silencio.", points: -2, next: "tribunalSecreto" }
    ]
},

tribunalSecreto: {
    text: "Un tribunal político secreto te acusa de terrorismo y conspiración alienígena.",
    options: [
        { text: "Culpar a Sandra.", points: -2, next: "traicionTotal" },
        { text: "Asumir la culpa.", points: -3, next: "carcelCaos" }
    ]
},

traicionTotal: {
    text: "Sandra finge llorar. 'Yo solo quería ayudar al país.'",
    options: [
        { text: "Insistir en que ella te manipuló.", points: -1, next: "carcelCaos" },
        { text: "Rendirse.", points: -2, next: "carcelCaos" }
    ]
},

carcelCaos: {
    text: "Te encierran. Desde la celda escuchas que Sandra intenta demandar hasta al presidente.",
    options: [
        { text: "Planear escapar.", points: 1, next: "invasionAlien" },
        { text: "Aceptar tu destino.", points: -2, next: "invasionAlien" }
    ]
},

invasionAlien: {
    text: "El cielo se abre. Naves alienígenas invaden Guatemala. Todo es destrucción.",
    options: [
        { text: "Observar el caos.", points: 0, next: "sandraHerida" },
        { text: "Intentar salir de la celda.", points: 1, next: "sandraHerida" }
    ]
},

sandraHerida: {
    text: "Sandra aparece herida frente a tu celda. 'Ayúdame… por favor.'",
    options: [
        { text: "Ayudarla.", points: 2, next: "escapeFinal" },
        { text: "Negarte.", points: -3, next: "finalSandraTeOdia" }
    ]
},

escapeFinal: {
    text: "Escapan entre explosiones mientras aliens pelean en las calles.",
    options: [
        { text: "Confiar nuevamente en Sandra.", points: 1, next: "finalCaotico" },
        { text: "Decidir que nunca confiarás en ella.", points: 0, next: "finalCaotico" }
    ]
},

finalSandraTeOdia: {
    text: "Sandra te mira con desprecio mientras todo arde.",
    type: "finalSandraEnemiga"
},

finalCaotico: {
    text: "Escapan del país mientras Guatemala queda en ruinas.",
    type: "finalSandraEnemiga"
},

// 🔴 FINAL MALO
finalSandraEnemiga: {
    text: "FINAL: Sandra es mi enemiga o amiga?"
},

// 🟢 RUTA EXCELENTE – PODER Y VELOCIDAD

rutaExitosaStart: {
    text: "Sandra sonríe con brillo en los ojos. 'Tengo un fetiche… autos y motos extremadamente veloces. La velocidad es poder.'",
    options: [
        { text: "Eso es impresionante.", points: 2, next: "regaloMoto" },
        { text: "Eso suena peligroso.", points: -1, next: "regaloMoto" }
    ]
},

regaloMoto: {
    text: "Decides sorprenderla con una moto deportiva de alta gama.",
    options: [
        { text: "Entregarle la moto.", points: 3, next: "huidaPais" },
        { text: "Dudar antes de dársela.", points: -2, next: "huidaPais" }
    ]
},

huidaPais: {
    text: "Sandra te toma del brazo. 'Nos vamos. Guatemala es muy pequeña para nosotros.' Cruzan la frontera rumbo a Belice.",
    options: [
        { text: "Apoyar completamente el plan.", points: 2, next: "protestasBelice" },
        { text: "Preguntar si es buena idea.", points: -1, next: "protestasBelice" }
    ]
},

protestasBelice: {
    text: "En Belice comienzan protestas organizadas por Sandra. La gente empieza a seguirla.",
    options: [
        { text: "Hablar en público apoyándola.", points: 3, next: "elogioSandra" },
        { text: "Quedarte en segundo plano.", points: 0, next: "elogioSandra" }
    ]
},

elogioSandra: {
    text: "Sandra te mira frente a la multitud. 'Eres el mejor aliado que he tenido.'",
    options: [
        { text: "Decir que ella es la mejor.", points: 2, next: "dineroPoder" },
        { text: "Responder con humildad.", points: 1, next: "dineroPoder" }
    ]
},

dineroPoder: {
    text: "Sandra te transfiere una enorme cantidad de dinero. 'Confío en ti.'",
    options: [
        { text: "Aceptar el dinero.", points: 2, next: "gobiernoBelice" },
        { text: "Decir que no es necesario.", points: 0, next: "gobiernoBelice" }
    ]
},

gobiernoBelice: {
    text: "Con influencia y estrategia, logran tomar el control político de Belice.",
    options: [
        { text: "Planear gobernar Guatemala también.", points: 3, next: "planGuatemala" },
        { text: "Consolidar poder primero.", points: 1, next: "planGuatemala" }
    ]
},

planGuatemala: {
    text: "Sandra susurra: 'Nuestro siguiente objetivo es Guatemala.'",
    options: [
        { text: "Apoyar sin dudar.", points: 2, next: "agradecimientoFinal" },
        { text: "Preguntar si es necesario.", points: -1, next: "agradecimientoFinal" }
    ]
},

agradecimientoFinal: {
    text: "Sandra sonríe mientras caminan hacia una playa paradisíaca. 'Gracias por creer en mí.'",
    options: [
        { text: "Decir que siempre estarás a su lado.", points: 2, next: "finalGobernarContigo" },
        { text: "Mirar el horizonte en silencio.", points: 1, next: "finalGobernarContigo" }
    ]
},

// 🟢 FINAL EXCELENTE
finalGobernarContigo: {
    text: "FINAL: Gobernar contigo es lo mejor"
},

// 🔴 DERROTA GLOBAL POR -10 PUNTOS
derrotaTotal: {
    ending: "derrota_Sandra"
}
};