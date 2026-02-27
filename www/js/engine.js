let storyPoints = 0;
let currentNode = "start";
let currentStory = null;
let currentCharacter = null;
let routeLocked = false;



function getCurrentUser(){
    const user = localStorage.getItem("userAccount");
    if(!user) return null;
    return JSON.parse(user).name;
}



function startStory(storyObject, characterId){

    currentStory = storyObject;
    currentCharacter = characterId;

    const username = getCurrentUser();

    if(!username){
        storyPoints = 0;
        currentNode = "start";
        routeLocked = false;
        renderStory();
        return;
    }

    const saveKey = "story_" + username + "_" + characterId;
    const saved = localStorage.getItem(saveKey);

    if(saved){
        const data = JSON.parse(saved);
        storyPoints = data.points ?? 0;
        currentNode = data.node ?? "start";
        routeLocked = data.routeLocked ?? false;
    } 
    else{
        storyPoints = 0;
        currentNode = "start";
        routeLocked = false;
    }

    const node = currentStory[currentNode];
    if(node && node.ending){
        showEnding(node.ending);
        return;
    }

    renderStory();
}



function renderStory(){

    const container = document.getElementById("chatMessages");
    container.innerHTML = "";

    if(!currentStory) return;

    const node = currentStory[currentNode];
    if(!node) return;

    if(node.specialCheck){
        evaluateStory();
        return;
    }

    if(node.ending){
        showEnding(node.ending);
        return;
    }

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.innerText = node.text;
    container.appendChild(bubble);

    if(node.options && node.options.length >= 1){

        node.options.forEach(option=>{

            const btn = document.createElement("button");
            btn.className = "chat-option";
            btn.innerText = option.text;

btn.onclick = ()=>{

    let newPoints = storyPoints + (option.points || 0);

    if(newPoints > 10) newPoints = 10;
    if(newPoints < -10) newPoints = -10;

    storyPoints = newPoints; // 🔥 ACTUALIZAR PUNTOS

    if(storyPoints <= -10){

        currentNode = "derrotaTotal";
        saveProgress();
        renderStory();
        return;
    }

    currentNode = option.next;
    saveProgress();          // 🔥 ESTO FALTABA
    renderStory();          // 🔥 ESTO FALTABA
};

            container.appendChild(btn);
        });
    }
}



function evaluateStory(){

    if(routeLocked) return;

    routeLocked = true;

    if(storyPoints <= -3){
        currentNode = "darkPathStart";
    }
    else if(storyPoints >= 8){
        currentNode = "rutaExitosaStart";
    }
    else{
        currentNode = "rutaNormalStart";
    }

    saveProgress();
    renderStory();
}



function showEnding(type){

    const container = document.getElementById("chatMessages");
    container.innerHTML = "";

    let text = "FIN";

    // 🟢 JUAN
    if(type === "derrota_Juan"){
        text = "SHO VOS CEROTE, NI ME HABLES.";
    }
    else if(type === "finalPepepinoRey"){
        text = "FINAL PEPEPINO EL REY";
    }
    else if(type === "finalINGJuan"){
        text = "FINAL: ING JUAN TU MEJOR AMIGO";
    }
    else if(type === "finalNormal"){
        text = "FINAL NORMAL";
    }

    // 🔵 AREVA
    else if(type === "derrota_Areva"){
        text = "No eras dign@ del imperio Guatemalteco.";
    }
    else if(type === "finalNormalAreva"){
        text = "FINAL NORMAL: NOVI@ DE AREVALO";
    }
    else if(type === "finalMaloAreva"){
        text = "FINAL MALO: Preso por conspiración alienígena.";
    }
    else if(type === "finalExcelenteAreva"){
        text = "FINAL EXCELENTE: Heredero Supremo protegido por Areva.";
    }

    // 🟡 SANDRA
    else if(type === "derrota_Sandra"){
        text = "Sandra te metió 9 demandas y te funó.";
    }
    else if(type === "finalRechazoSandra"){
        text = "Sandra te metió preso por acoso.";
    }
    else if(type === "finalEsclavoSandra"){
        text = "FINAL: Esclavo de Sandra.";
    }

    // 🟣 ALE
    else if(type === "derrota_Ale"){
        text = "Ni valías la pena.";
    }
    else if(type === "finalMaloAle"){
        text = 'FINAL: "NO debiste jugar con él..."';
    }
    else if(type === "finalExcelenteAle"){
        text = 'FINAL: "Un amor peligroso"';
    }

    const bubble = document.createElement("div");
    bubble.className = "chat-bubble";
    bubble.innerText = text;
    container.appendChild(bubble);

    saveProgress();
}



function saveProgress(){

    const username = getCurrentUser();
    if(!username) return;

    const saveKey = "story_" + username + "_" + currentCharacter;

    localStorage.setItem(
        saveKey,
        JSON.stringify({
            points: storyPoints,
            node: currentNode,
            routeLocked: routeLocked
        })
    );
}