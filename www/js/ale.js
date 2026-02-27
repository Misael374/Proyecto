const aleStory = {

    // =========================
    // 🔹 INICIO (1–20)
    // =========================

    start: {
        text: "Hola preciosa… desde que te vi supe que eras el amor de mi vida 💖✨ ¿Te sorprende que te ame así?",
        options: [
            { text: "Sí, es muy rápido.", points: -1, next: "piropo1" },
            { text: "Un poco, pero continúa.", points: 1, next: "piropo1" },
            { text: "JAJA a ver qué más dices.", points: 0, next: "piropo1" }
        ]
    },

    piropo1: {
        text: "Eres como Nokia 1100… eterna e indestructible 📱❤️",
        options: [
            { text: "Eso fue viejo…", points: -1, next: "piropo2" },
            { text: "JAJAJA me gustó.", points: 1, next: "piropo2" }
        ]
    },

    piropo2: {
        text: "Eres mi disquete favorito… guardaría mi corazón en ti 💾",
        options: [
            { text: "Eso sí fue demasiado.", points: -2, next: "piropo3" },
            { text: "Creativo la verdad.", points: 1, next: "piropo3" }
        ]
    },

    piropo3: {
        text: "Si fueras canción serías 'Mi princesa' versión 1998 🎶",
        options: [
            { text: "JAJA basta.", points: -1, next: "preguntaAmor" },
            { text: "Sigue, me divierte.", points: 1, next: "preguntaAmor" }
        ]
    },

    preguntaAmor: {
        text: "Pero dime… ¿me amas tú también? 🥺",
        options: [
            { text: "Tal vez.", points: 1, next: "pizza1" },
            { text: "No exageres.", points: -2, next: "pizza1" }
        ]
    },

    pizza1: {
        text: "Te invito a la pisa 🍕 yo pago todo, estoy contra la corrupción y a favor del amor.",
        options: [
            { text: "Acepto la pisa.", points: 2, next: "charlaDia" },
            { text: "No quiero salir.", points: -4, next: "rechazoInicial" }
        ]
    },

    rechazoInicial: {
        ending: "derrota_Ale"
    },

    charlaDia: {
        text: "¿Cómo estuvo tu día? El mío fue increíble… pensé en ti todo el tiempo.",
        options: [
            { text: "Normal la verdad.", points: 0, next: "charlaCarros" },
            { text: "Fue pesado.", points: 1, next: "charlaCarros" }
        ]
    },

    charlaCarros: {
        text: "A mí me encantan los carros… tengo camionetas hermosas 🚙",
        options: [
            { text: "Me gustan los carros.", points: 1, next: "charlaCasas" },
            { text: "No me interesan.", points: -1, next: "charlaCasas" }
        ]
    },

    charlaCasas: {
        text: "También tengo una mansión preciosa… deberías verla.",
        options: [
            { text: "Suena interesante.", points: 2, next: "ayudaCreacion" },
            { text: "Suena sospechoso.", points: -2, next: "ayudaCreacion" }
        ]
    },

    ayudaCreacion: {
        text: "Yo ayudé a alguien a crear algo muy importante… no puedo decir qué 😉",
        options: [
            { text: "Qué misterioso.", points: 1, next: "confesion" },
            { text: "Eso suena raro.", points: -2, next: "confesion" }
        ]
    },

    confesion: {
        text: "Debo confesarte… soy medio gey… me gusta experimentar.",
        options: [
            { text: "No hay problema.", points: 2, next: "mansionInvitacion" },
            { text: "Eso me preocupa.", points: -3, next: "mansionInvitacion" }
        ]
    },

    mansionInvitacion: {
        text: "Ven a mi mansión esta noche… prometo tratarte como reina 👑",
        options: [
            { text: "Voy contigo.", points: 2, next: "evaluacion" },
            { text: "No voy LOLLLLL VIEJO RABO VERDE.", points: -10, next: "derrotaTotal" }
        ]
    },
    
    evaluacion: {
    specialCheck: true
    },

    // =========================
    // 🟢 RUTA NORMAL (21–45)
    // =========================

    rutaNormalStart: {
        text: "Llegan a la mansión. Te entrega las llaves de la camioneta.",
        options: [
            { text: "Conducir tú.", points: 1, next: "rutaNormal2" },
            { text: "Que él maneje.", points: 0, next: "rutaNormal2" }
        ]
    },

    rutaNormal2: {
        text: "Mientras manejan intenta besarte por equivocación.",
        options: [
            { text: "Empujarlo.", points: -1, next: "rutaNormal3" },
            { text: "Dejarlo.", points: 2, next: "rutaNormal3" }
        ]
    },

    rutaNormal3: {
        text: "Sus muletas golpean el vidrio… el carro pierde control.",
        options: [
            { text: "Girar fuerte.", points: 0, next: "rutaNormal4" },
            { text: "Frenar rápido.", points: 1, next: "rutaNormal4" }
        ]
    },

    rutaNormal4: {
        text: "Caen a un barranco… pero sobreviven.",
        options: [
            { text: "Salir primero.", points: 0, next: "rutaNormal5" },
            { text: "Ayudarlo a salir.", points: 2, next: "rutaNormal5" }
        ]
    },

    rutaNormal5: {
        text: "Alejandro te toma la mano y pregunta si estás bien.",
        options: [
            { text: "Sí, estoy bien.", points: 1, next: "rutaNormal6" },
            { text: "Me duele un poco.", points: 0, next: "rutaNormal6" }
        ]
    },

    rutaNormal6: {
        text: "Te dice un piropo para animarte: 'Ni el choque puede romper nuestro amor'.",
        options: [
            { text: "Sonreír.", points: 2, next: "rutaNormal7" },
            { text: "Ignorarlo.", points: -1, next: "rutaNormal7" }
        ]
    },

    rutaNormal7: {
        text: "Caminan juntos saliendo del barranco.",
        options: [
            { text: "Tomar su mano.", points: 2, next: "rutaNormal8" },
            { text: "Caminar separado.", points: 0, next: "rutaNormal8" }
        ]
    },

    rutaNormal8: {
        text: "Alejandro se detiene y te dice que te ama.",
        options: [
            { text: "Decirle que también.", points: 3, next: "finalNormalAle" },
            { text: "No responder.", points: -1, next: "finalNormalAle" }
        ]
    },

    finalNormalAle: {
        ending: "finalNormalAle"
    },

    derrotaTotal: {
        ending: "derrota_Ale"
    },

    // =========================
// 🔴 RUTA MALA ALE
// =========================

darkPathStart: {
    text: "Debo contarte algo… me gusta experimentar… mucho.",
    options: [
        { text: "¿En qué sentido?", points: -1, next: "mala1" },
        { text: "Eso suena raro.", points: -2, next: "mala1" }
    ]
},

mala1: {
    text: "Como soy medio gey… experimento de todo.",
    options: [
        { text: "No veo problema.", points: -1, next: "mala2" },
        { text: "Eso ya es sospechoso.", points: -2, next: "mala2" }
    ]
},

mala2: {
    text: "He hecho cosas… científicas.",
    options: [
        { text: "¿Qué clase de cosas?", points: -1, next: "mala3" },
        { text: "No me gusta esto.", points: -2, next: "mala3" }
    ]
},

mala3: {
    text: "Yo… ayudé a crear el COVID 19.",
    options: [
        { text: "¿Estás loco?", points: -3, next: "discusion1" },
        { text: "Eso es imposible.", points: -2, next: "discusion1" }
    ]
},

// 🔥 Discusión 4 nudos

discusion1: {
    text: "No me hables así… hice lo necesario.",
    options: [
        { text: "Eso es inhumano.", points: -2, next: "discusion2" },
        { text: "Te denunciaré.", points: -3, next: "discusion2" }
    ]
},

discusion2: {
    text: "No sabes lo que dices.",
    options: [
        { text: "Sí lo sé.", points: -1, next: "discusion3" },
        { text: "Explícate.", points: -1, next: "discusion3" }
    ]
},

discusion3: {
    text: "Todo fue por un plan mayor.",
    options: [
        { text: "¿Qué plan?", points: -1, next: "discusion4" },
        { text: "No te creo.", points: -2, next: "discusion4" }
    ]
},

discusion4: {
    text: "Está bien… perdón. Me alteré.",
    options: [
        { text: "Acepto tu disculpa.", points: 0, next: "mansionMala1" },
        { text: "No confío en ti.", points: -2, next: "mansionMala1" }
    ]
},

mansionMala1: {
    text: "Ven a mi mansión… te lo explicaré todo.",
    options: [
        { text: "Voy.", points: -1, next: "mansionMala2" },
        { text: "No quiero.", points: -4, next: "derrotaTotal" }
    ]
},

mansionMala2: {
    text: "Al entrar algo se siente extraño… demasiado silencio.",
    options: [
        { text: "Seguir caminando.", points: -1, next: "mansionMala3" },
        { text: "Preguntar qué pasa.", points: -1, next: "mansionMala3" }
    ]
},

mansionMala3: {
    text: "Te agarra del hombro con fuerza.",
    options: [
        { text: "Soltarme.", points: -1, next: "china1" },
        { text: "Mirarlo fijo.", points: -1, next: "china1" }
    ]
},

china1: {
    text: "Cierras los ojos… cuando los abres estás en un cuarto en China.",
    options: [
        { text: "¿Qué es esto?", points: -1, next: "china2" },
        { text: "Estoy soñando.", points: -1, next: "china2" }
    ]
},

china2: {
    text: "Ves al presidente de China junto con Putin observándote.",
    options: [
        { text: "Esto no puede ser real.", points: -1, next: "alien1" },
        { text: "¿Qué hicieron conmigo?", points: -1, next: "alien1" }
    ]
},

alien1: {
    text: "Miras tus manos… ya no son humanas.",
    options: [
        { text: "¡Me convertí en alien!", points: -1, next: "alien2" },
        { text: "Esto es una pesadilla.", points: -1, next: "alien2" }
    ]
},

alien2: {
    text: "Un alien a tu lado susurra: 'Iremos a la guerra'.",
    options: [
        { text: "¿Contra quién?", points: -1, next: "alien3" },
        { text: "No quiero esto.", points: -1, next: "alien3" }
    ]
},

alien3: {
    text: "Otro alien te mira con lágrimas y dice: 'Cuídate… esto no ha terminado.'",
    options: [
        { text: "Mirar a Alejandro.", points: 0, next: "finalMaloAle" },
        { text: "Aceptar tu destino.", points: 0, next: "finalMaloAle" }
    ]
},

finalMaloAle: {
    ending: "finalMaloAle"
}, 

// =========================
// 🟡 RUTA EXCELENTE ALE
// =========================

rutaExitosaStart: {
    text: "Hay un secreto gubernamental que solo puedo contarte a ti.",
    options: [
        { text: "Confío en ti.", points: 2, next: "excelente1" },
        { text: "Suena peligroso.", points: 1, next: "excelente1" }
    ]
},

excelente1: {
    text: "Viajan en avión privado. Alejandro se declara formalmente.",
    options: [
        { text: "Acepto ser tu novi@.", points: 3, next: "excelente2" },
        { text: "No puedo.", points: 0, next: "excelente2" }
    ]
},

excelente2: {
    text: "Llegan a China. Te muestran que los aliens tienen conciencia.",
    options: [
        { text: "Esto es increíble.", points: 2, next: "excelente3" },
        { text: "Es aterrador.", points: 1, next: "excelente3" }
    ]
},

excelente3: {
    text: "Presidentes te saludan. Alejandro dice que te quedes en China.",
    options: [
        { text: "Acepto quedarme.", points: 2, next: "excelente4" },
        { text: "No tengo opción.", points: 1, next: "excelente4" }
    ]
},

excelente4: {
    text: "Un alien con lágrimas susurra: 'La guerra está a punto de comenzar'.",
    options: [
        { text: "Tomar la mano de Alejandro.", points: 0, next: "finalExcelenteAle" },
        { text: "Mirar al alien fijamente.", points: 0, next: "finalExcelenteAle" }
    ]
},

finalExcelenteAle: {
    ending: "finalExcelenteAle"
}

};

