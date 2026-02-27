const juanStory = {

start: {
    text: "Juan: Qué pasa. Estoy en la universidad. Desde la mañana todo se siente pesado.",
    options: [
        { text: "¿Qué pasó ahora?", next: "uniMorning", points: +1 },
        { text: "Siempre estás igual", next: "uniMorning", points: -1 },
        { text: "Contame bien", next: "uniMorning", points: +2 }
    ]
},

// ================= FASE 1 - UNIVERSIDAD =================

uniMorning: {
    text: "Juan: Me desperté tarde. No dormí casi nada. Llegué corriendo a clase. El salón estaba lleno y el profesor ya estaba explicando un proyecto nuevo.",
    options: [
        { text: "¿Proyecto difícil?", next: "profesorClase", points: +1 },
        { text: "Eso te pasa por desvelarte", next: "profesorClase", points: -2 }
    ]
},

profesorClase: {
    text: "Juan: El profesor habló casi una hora sin parar. Nadie entendía bien qué quería. Dijo que el proyecto define el curso completo.",
    options: [
        { text: "Podés con eso", next: "claseAburrida", points: +2 },
        { text: "Suena imposible", next: "claseAburrida", points: -1 }
    ]
},

claseAburrida: {
    text: "Juan: Después la clase se volvió eterna. Miraba el reloj cada cinco minutos. Sentía el cansancio acumulado.",
    options: [
        { text: "¿Te sentías agotado?", next: "cansancioUni", points: +1 },
        { text: "Dramático como siempre", next: "cansancioUni", points: -2 }
    ]
},

cansancioUni: {
    text: "Juan: No es solo cansancio físico. Es como si todo pesara más. Pensé en escribirte pero no quería molestar.",
    options: [
        { text: "Nunca molestas", next: "mensajeTarde", points: +2 },
        { text: "Pues sí molestás a veces", next: "mensajeTarde", points: -3 }
    ]
},

mensajeTarde: {
    text: "Juan: A la tarde salí de la universidad y me quedé sentado afuera. No quería volver a casa todavía.",
    options: [
        { text: "¿Te pasó algo más?", next: "problemasChamba", points: +1 },
        { text: "Volvé a casa y ya", next: "problemasChamba", points: -1 }
    ]
},

// ================= PROBLEMAS =================

problemasChamba: {
    text: "Juan: En el trabajo me están presionando. Me dieron tareas extra. Siento que haga lo que haga no es suficiente.",
    options: [
        { text: "Eso no define tu valor", next: "discusionAmigos", points: +2 },
        { text: "Tenés que esforzarte más", next: "discusionAmigos", points: -3 }
    ]
},

discusionAmigos: {
    text: "Juan: Encima hoy discutí con mis amigos. Dijeron que ya no soy el mismo. Que estoy distante.",
    options: [
        { text: "Tal vez están preocupados", next: "sentirseSolo", points: +2 },
        { text: "Que exagerados", next: "sentirseSolo", points: -2 }
    ]
},

sentirseSolo: {
    text: "Juan: Me quedé pensando en eso. Sentí que nadie realmente entiende lo que me pasa.",
    options: [
        { text: "Yo te escucho", next: "faseCasaInicio", points: +3 },
        { text: "No es para tanto", next: "faseCasaInicio", points: -3 }
    ]
},

// ================= FASE 2 - CASA =================

faseCasaInicio: {
    text: "Juan: Llegué a casa. Almorcé sin hambre. Me senté frente a la computadora intentando avanzar en el proyecto.",
    options: [
        { text: "¿Avanzaste algo?", next: "programandoCasa", points: +1 },
        { text: "Seguro te distraíste", next: "programandoCasa", points: -1 }
    ]
},

programandoCasa: {
    text: "Juan: Abrí el editor. Miraba el código pero mi mente estaba en otro lado. Mis amigos estaban jugando y me invitaron.",
    options: [
        { text: "Jugá un rato para despejarte", next: "jugandoAmigos", points: +1 },
        { text: "Ignoralos y seguí trabajando", next: "jugandoAmigos", points: -2 }
    ]
},

jugandoAmigos: {
    text: "Juan: Entré un rato. Al inicio me distrajo, pero después empezaron bromas pesadas. Me sentí fuera de lugar.",
    options: [
        { text: "Eso duele", next: "ansiedadInicio", points: +2 },
        { text: "No seas sensible", next: "ansiedadInicio", points: -3 }
    ]
},

ansiedadInicio: {
    text: "Juan: Me salí del juego. Sentí el pecho apretado. La respiración rara. Pensé que algo estaba mal conmigo.",
    options: [
        { text: "Respirá profundo, estoy acá", next: "confesionDepresion", points: +3 },
        { text: "Se te va a pasar", next: "confesionDepresion", points: -2 }
    ]
},

confesionDepresion: {
    text: "Juan: Hace meses me siento así. Cansado, vacío. No lo había dicho en serio antes.",
    options: [
        { text: "Gracias por confiar en mí", next: "ayudaProceso", points: +3 },
        { text: "Eso le pasa a todos", next: "ayudaProceso", points: -4 }
    ]
},

ayudaProceso: {
    text: "Juan: Decidí tomar un descanso real. Fui con un profesional. Me recetaron tratamiento y estoy intentando mejorar.",
    options: [
        { text: "Me alegra que busques ayuda", next: "postDescanso", points: +3 },
        { text: "No necesitabas eso", next: "postDescanso", points: -5 }
    ]
},

postDescanso: {
    text: "Juan: Después del descanso me siento un poco más estable. No perfecto, pero mejor. Ahora quiero saber algo.",
    options: [
        { text: "Decime", next: "decisionFinal", points: +1 },
        { text: "¿Qué ahora?", next: "decisionFinal", points: -1 }
    ]
},

// ================= FASE 3 - DECISIÓN =================

decisionFinal: {
    text: "Juan: Después de todo esto... quiero saber si realmente te importa lo que me pasa.",
    options: [
        { text: "Sí, siempre", next: "evaluacion", points: +4 },
        { text: "No sé", next: "evaluacion", points: -2 },
        { text: "Me importa pero también tengo mis límites", next: "evaluacion", points: +1 }
    ]
},

evaluacion: {
    specialCheck: true
},

// ================= RUTA OSCURA =================

darkPathStart: {
    text: "Juan: He estado pensando. Tal vez no nací para ser normal. Tal vez nací para algo más grande.",
    options: [
        { text: "¿Más grande cómo?", next: "planRevelacion1", points: 2 },
        { text: "Estás hablando raro", next: "planRevelacion1", points: -2 }
    ]
},

planRevelacion1: {
    text: "Juan: Gobernar. Controlar. Ordenar el mundo como debería ser. Estoy cansado del caos.",
    options: [
        { text: "Eso suena peligroso", next: "planRevelacion2", points: 1 },
        { text: "Te escucho", next: "planRevelacion2", points: 0 }
    ]
},

planRevelacion2: {
    text: "Juan: Voy a fusionarme con un pino. No es broma. Un pino es eterno, firme. Yo seré más que humano.",
    options: [
        { text: "¿Qué estás diciendo?", next: "pepepinoNombre", points: 2 },
        { text: "Explícate mejor", next: "pepepinoNombre", points: -1 }
    ]
},

pepepinoNombre: {
    text: "Juan: PEPEPINO. Ese será mi nombre. Pepe. El inicio del nuevo orden.",
    options: [
        { text: "Eso es absurdo", next: "planMalvado", points: -2 },
        { text: "¿Y cuál es el plan?", next: "planMalvado", points: 0 }
    ]
},

planMalvado: {
    text: "Juan: Primero influencia digital. Luego manipulación social. Después liderazgo. Finalmente dominio global. Todo empieza pequeño.",
    options: [
        { text: "Estás perdiendo el control", next: "logroForma", points: -2 },
        { text: "Sigo escuchando", next: "logroForma", points: 1 }
    ]
},

logroForma: {
    text: "Juan: Ya encontré la forma. No es física. Es mental. Me estoy convirtiendo en algo superior.",
    options: [
        { text: "Esto ya es preocupante", next: "preguntaLealtad", points: -2 },
        { text: "¿Y ahora qué?", next: "preguntaLealtad", points: 1 }
    ]
},

preguntaLealtad: {
    text: "Juan: Necesito saber si estás de mi parte.",
    options: [
        { text: "No", next: "cosasRaras1", points: -1 },
        { text: "No sé qué decir", next: "cosasRaras1", points: 0 }
    ]
},

cosasRaras1: {
    text: "Juan: Los árboles escuchan. El viento me habla. Ya no hablo con nadie más. Solo contigo.",
    options: [
        { text: "Necesitas ayuda real", next: "cosasRaras2", points: -3 },
        { text: "Esto no está bien", next: "cosasRaras2", points: 1 }
    ]
},

cosasRaras2: {
    text: "Juan: Soy Pepe ahora. Juan fue débil. Pepe no necesita aprobación.",
    options: [
        { text: "Esto se salió de control", next: "agradecimientoFinal", points: -1 },
        { text: "No sé quién eres ya", next: "agradecimientoFinal", points: -2 }
    ]
},

agradecimientoFinal: {
    text: "Juan: Aun así... gracias por haber sido mi amigo cuando era humano.",
    ending: "finalPepepinoRey"
},

derrotaTotal: {
    text: "Juan: Mejor sho no me hables.",
    ending: "derrota_Juan"
},

// ================= RUTA NORMAL =================

rutaNormalStart: {
    text: "Juan: Supongo que la vida sigue. Nada épico. Solo proyectos, trabajo y café.",
    options: [
	{ text: "Así es la vida", next: "vidaCotidiana1", points: 2 },
        { text: "gallina", next: "vidaCotidiana1", points: -1 }
    ]
},

vidaCotidiana1: {
    text: "Juan: Terminé el proyecto a última hora. Casi muero del estrés pero sobreviví.",
    options: [
	{ text: "Clásico Juan", next: "vidaCotidiana2", points: 2 },
        { text: "pinche Juan siempre mamando", next: "vidaCotidiana2", points: -2 }
    ]
},

vidaCotidiana2: {
    text: "Juan: Mis amigos siguen molestando. Yo sigo riéndome. Nada cambia mucho.",
    options: [
        { text: "Al menos hay paz", next: "finalNormalExpandido", points: 0 },
        { text: "SIX SEVEN 6777777777", next: "derrotaTotal", points: -10 }
    ]
},

finalNormalExpandido: {
    text: "Juan: No todo es grandioso, pero tampoco terrible. Y eso está bien.",
    ending: "finalNormal"
},
// ================= RUTA EXITOSA =================

rutaExitosaStart: {
    text: "Juan: Gracias. De verdad. Me ayudaste más de lo que crees.",
    options: [
        { text: "Siempre estaré", next: "mejoresAmigos1", points: 2 },
        { text: "vale w ta bien", next: "mejoresAmigos1", points: -2 }
    ]
},

mejoresAmigos1: {
    text: "Juan: Creo que somos mejores amigos oficialmente.",
    options: [
        { text: "Obviamente", next: "bromas1", points: 2 },
        { text: "En tus sueños ", next: "bromas1", points: -2 }
    ]
},

bromas1: {
    text: "Juan: Aunque sigues siendo medio raro.",
    options: [
        { text: "Y tú peor", next: "confesionNoDicha", points: 3 },
        { text: "Men eres tu el cerote rarito", next: "confesionNoDicha", points: -4 }
    ]
},

confesionNoDicha: {
    text: "Juan: A veces quiero decir algo más... pero mejor no.",
    options: [
        { text: "Algún día me lo dirás", next: "desahogo", points: 2 },
        { text: "Te gusta mi tia?", next: "desahogo", points: -2 }
    ]
},

desahogo: {
    text: "Juan: Contigo puedo hablar de todo. De mis miedos, de mis metas.",
    options: [
        { text: "Y seguirás logrando cosas", next: "amorVida", points: 0 },
        { text: "dale y dale con eso", next: "amorVida", points: -2 }
    ]
},

amorVida: {
    text: "Juan: Conocí a alguien. Creo que es el amor de mi vida.",
    options: [
        { text: "¡Cuéntame todo!", next: "graduacionFinal", points: 0 }
    ]
},

graduacionFinal: {
    text: "Juan: Me gradué. Ahora soy ingeniero. Y tú estuviste desde el principio.",
    ending: "finalINGJuan"
}
};