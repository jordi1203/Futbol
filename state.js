// state.js - Motor de Estado y Persistencia para CD Xeraco

const STORAGE_KEY = 'cd_xeraco_manager_state';

// Formaciones estándar predefinidas (coordenadas x, y en porcentaje de 0 a 100)
// x: de 0 (izquierda) a 100 (derecha)
// y: de 10 (ataque) a 90 (defensa)
const DEFAULT_FORMATIONS = {
    '4-4-2': [
        { id: 0, role: 'POR', pos: 'Portero', x: 50, y: 85 },
        { id: 1, role: 'LD', pos: 'Defensa', x: 15, y: 68 },
        { id: 2, role: 'DFD', pos: 'Defensa', x: 38, y: 72 },
        { id: 3, role: 'DFI', pos: 'Defensa', x: 62, y: 72 },
        { id: 4, role: 'LI', pos: 'Defensa', x: 85, y: 68 },
        { id: 5, role: 'MD', pos: 'Centrocampista', x: 15, y: 40 },
        { id: 6, role: 'MCD', pos: 'Centrocampista', x: 38, y: 45 },
        { id: 7, role: 'MCI', pos: 'Centrocampista', x: 62, y: 45 },
        { id: 8, role: 'MI', pos: 'Centrocampista', x: 85, y: 40 },
        { id: 9, role: 'DC1', pos: 'Delantero', x: 35, y: 18 },
        { id: 10, role: 'DC2', pos: 'Delantero', x: 65, y: 18 }
    ],
    '4-3-3': [
        { id: 0, role: 'POR', pos: 'Portero', x: 50, y: 85 },
        { id: 1, role: 'LD', pos: 'Defensa', x: 15, y: 68 },
        { id: 2, role: 'DFD', pos: 'Defensa', x: 38, y: 72 },
        { id: 3, role: 'DFI', pos: 'Defensa', x: 62, y: 72 },
        { id: 4, role: 'LI', pos: 'Defensa', x: 85, y: 68 },
        { id: 5, role: 'MC', pos: 'Centrocampista', x: 50, y: 50 },
        { id: 6, role: 'MCD', pos: 'Centrocampista', x: 30, y: 45 },
        { id: 7, role: 'MCI', pos: 'Centrocampista', x: 70, y: 45 },
        { id: 8, role: 'ED', pos: 'Delantero', x: 20, y: 18 },
        { id: 9, role: 'DC', pos: 'Delantero', x: 50, y: 15 },
        { id: 10, role: 'EI', pos: 'Delantero', x: 80, y: 18 }
    ],
    '3-5-2': [
        { id: 0, role: 'POR', pos: 'Portero', x: 50, y: 85 },
        { id: 1, role: 'DFD', pos: 'Defensa', x: 25, y: 72 },
        { id: 2, role: 'DFC', pos: 'Defensa', x: 50, y: 75 },
        { id: 3, role: 'DFI', pos: 'Defensa', x: 75, y: 72 },
        { id: 4, role: 'CAD', pos: 'Centrocampista', x: 12, y: 48 },
        { id: 5, role: 'MCD', pos: 'Centrocampista', x: 35, y: 48 },
        { id: 6, role: 'MC', pos: 'Centrocampista', x: 50, y: 38 },
        { id: 7, role: 'MCI', pos: 'Centrocampista', x: 65, y: 48 },
        { id: 8, role: 'CAI', pos: 'Centrocampista', x: 88, y: 48 },
        { id: 9, role: 'DC1', pos: 'Delantero', x: 35, y: 18 },
        { id: 10, role: 'DC2', pos: 'Delantero', x: 65, y: 18 }
    ],
    '4-2-3-1': [
        { id: 0, role: 'POR', pos: 'Portero', x: 50, y: 85 },
        { id: 1, role: 'LD', pos: 'Defensa', x: 15, y: 68 },
        { id: 2, role: 'DFD', pos: 'Defensa', x: 38, y: 72 },
        { id: 3, role: 'DFI', pos: 'Defensa', x: 62, y: 72 },
        { id: 4, role: 'LI', pos: 'Defensa', x: 85, y: 68 },
        { id: 5, role: 'MCD1', pos: 'Centrocampista', x: 35, y: 52 },
        { id: 6, role: 'MCD2', pos: 'Centrocampista', x: 65, y: 52 },
        { id: 7, role: 'MCO', pos: 'Centrocampista', x: 50, y: 32 },
        { id: 8, role: 'ED', pos: 'Delantero', x: 20, y: 28 },
        { id: 9, role: 'EI', pos: 'Delantero', x: 80, y: 28 },
        { id: 10, role: 'DC', pos: 'Delantero', x: 50, y: 15 }
    ]
};

// Datos iniciales de ejemplo si no hay nada en localStorage
const INITIAL_STATE = {
    players: [
        {
            id: 'p1',
            name: 'Pau Sanchis',
            nickname: 'Pau',
            number: 1,
            position: 'Portero',
            photo: null,
            stats: { goals: 0, assists: 0, minutes: 180, yellowCards: 0, redCards: 0, matchesPlayed: 2 },
            matchesHistory: []
        },
        {
            id: 'p2',
            name: 'Carlos Gomar',
            nickname: 'Gomar',
            number: 4,
            position: 'Defensa',
            photo: null,
            stats: { goals: 0, assists: 0, minutes: 180, yellowCards: 1, redCards: 0, matchesPlayed: 2 },
            matchesHistory: []
        },
        {
            id: 'p3',
            name: 'Adrián Pastor',
            nickname: 'Pastor',
            number: 3,
            position: 'Defensa',
            photo: null,
            stats: { goals: 0, assists: 0, minutes: 150, yellowCards: 0, redCards: 0, matchesPlayed: 2 },
            matchesHistory: []
        },
        {
            id: 'p4',
            name: 'Vicente Mas',
            nickname: 'V. Mas',
            number: 6,
            position: 'Centrocampista',
            photo: null,
            stats: { goals: 1, assists: 1, minutes: 165, yellowCards: 1, redCards: 0, matchesPlayed: 2 },
            matchesHistory: []
        },
        {
            id: 'p5',
            name: 'Xavi Llorca',
            nickname: 'Llorca',
            number: 8,
            position: 'Centrocampista',
            photo: null,
            stats: { goals: 1, assists: 0, minutes: 140, yellowCards: 0, redCards: 0, matchesPlayed: 2 },
            matchesHistory: []
        },
        {
            id: 'p6',
            name: 'Dani Meló',
            nickname: 'Dani Meló',
            number: 10,
            position: 'Delantero',
            photo: null,
            stats: { goals: 2, assists: 2, minutes: 170, yellowCards: 0, redCards: 0, matchesPlayed: 2 },
            matchesHistory: []
        },
        {
            id: 'p7',
            name: 'Marc Sendra',
            nickname: 'Sendra',
            number: 9,
            position: 'Delantero',
            photo: null,
            stats: { goals: 1, assists: 1, minutes: 155, yellowCards: 0, redCards: 0, matchesPlayed: 2 },
            matchesHistory: []
        },
        {
            id: 'p8',
            name: 'Juanpe Ortiz',
            nickname: 'Juanpe',
            number: 7,
            position: 'Delantero',
            photo: null,
            stats: { goals: 0, assists: 0, minutes: 45, yellowCards: 0, redCards: 0, matchesPlayed: 2 },
            matchesHistory: []
        },
        {
            id: 'p9',
            name: 'Rubén Soler',
            nickname: 'Soler',
            number: 14,
            position: 'Centrocampista',
            photo: null,
            stats: { goals: 0, assists: 0, minutes: 60, yellowCards: 1, redCards: 0, matchesPlayed: 2 },
            matchesHistory: []
        },
        {
            id: 'p10',
            name: 'Hugo Fuster',
            nickname: 'Fuster',
            number: 2,
            position: 'Defensa',
            photo: null,
            stats: { goals: 0, assists: 0, minutes: 30, yellowCards: 0, redCards: 0, matchesPlayed: 1 },
            matchesHistory: []
        },
        {
            id: 'p11',
            name: 'Alex Peiró',
            nickname: 'Peiró',
            number: 5,
            position: 'Defensa',
            photo: null,
            stats: { goals: 0, assists: 0, minutes: 90, yellowCards: 0, redCards: 0, matchesPlayed: 1 },
            matchesHistory: []
        },
        {
            id: 'p12',
            name: 'Joan Gadea',
            nickname: 'Joan',
            number: 13,
            position: 'Portero',
            photo: null,
            stats: { goals: 0, assists: 0, minutes: 0, yellowCards: 0, redCards: 0, matchesPlayed: 0 },
            matchesHistory: []
        }
    ],
    matches: [
        {
            id: 'm1',
            opponent: 'Simat CD',
            date: '2026-05-10',
            goalsXeraco: 3,
            goalsOpponent: 1,
            played: true,
            lineup: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p11', 'p10', 'p9', 'p8'],
            events: [
                { type: 'goal', minute: 14, player: 'p4', assistant: 'p6' },
                { type: 'goal', minute: 32, player: 'p5', assistant: 'p4' },
                { type: 'substitution', minute: 60, playerOut: 'p3', playerIn: 'p10' },
                { type: 'substitution', minute: 75, playerOut: 'p5', playerIn: 'p9' },
                { type: 'card', cardType: 'yellow', minute: 81, player: 'p4' },
                { type: 'goal', minute: 87, player: 'p7', assistant: 'p6' }
            ]
        },
        {
            id: 'm2',
            opponent: 'UE Gandia B',
            date: '2026-05-17',
            goalsXeraco: 2,
            goalsOpponent: 2,
            played: true,
            lineup: ['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p9', 'p8'],
            events: [
                { type: 'goal', minute: 22, player: 'p6', assistant: 'p7' },
                { type: 'card', cardType: 'yellow', minute: 40, player: 'p2' },
                { type: 'substitution', minute: 45, playerOut: 'p4', playerIn: 'p8' },
                { type: 'card', cardType: 'yellow', minute: 67, player: 'p9' },
                { type: 'goal', minute: 89, player: 'p6', assistant: null }
            ]
        }
    ],
    kits: {
        home: {
            primary: '#ffffff', // Blanco CD Xeraco
            secondary: '#000000', // Negro
            numbers: '#000000',
            pattern: 'solid'
        },
        away: {
            primary: '#1e3a8a', // Azul royal
            secondary: '#f59e0b', // Amarillo oro
            numbers: '#ffffff',
            pattern: 'stripes'
        },
        goalkeeper: {
            primary: '#10b981', // Verde
            secondary: '#064e3b',
            numbers: '#ffffff',
            pattern: 'solid'
        }
    },
    formations: {
        '4-4-2': DEFAULT_FORMATIONS['4-4-2'],
        '4-3-3': DEFAULT_FORMATIONS['4-3-3'],
        '3-5-2': DEFAULT_FORMATIONS['3-5-2'],
        '4-2-3-1': DEFAULT_FORMATIONS['4-2-3-1']
    },
    activeFormation: '4-4-2',
    activeLineup: {
        // Asignaciones de la formación actual (índice formación -> id jugador)
        positions: {
            0: 'p1',   // POR
            1: 'p11',  // LD
            2: 'p2',   // DFD
            3: 'p3',   // DFI
            4: 'p10',  // LI
            5: 'p4',   // MD
            6: 'p5',   // MCD
            7: 'p9',   // MCI
            8: 'p8',   // MI
            9: 'p6',   // DC1
            10: 'p7'   // DC2
        },
        bench: ['p12'] // Suplentes
    }
};

// Carga el estado actual desde LocalStorage o lo inicializa
function getAppState() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
            const parsed = JSON.parse(stored);
            // Asegurar que las propiedades básicas existan
            if (!parsed.players) parsed.players = [];
            if (!parsed.matches) parsed.matches = [];
            if (!parsed.kits) parsed.kits = INITIAL_STATE.kits;
            if (!parsed.formations) parsed.formations = INITIAL_STATE.formations;
            if (!parsed.activeFormation) parsed.activeFormation = '4-4-2';
            if (!parsed.activeLineup) parsed.activeLineup = INITIAL_STATE.activeLineup;
            return parsed;
        }
    } catch (e) {
        console.error("Error al cargar localStorage:", e);
    }
    // Inicializar con la plantilla por defecto si está vacío
    localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_STATE));
    return JSON.parse(JSON.stringify(INITIAL_STATE));
}

// Guarda el estado actual en LocalStorage
function saveAppState(state) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    // Disparar un evento para que otras pestañas o scripts se enteren
    window.dispatchEvent(new Event('storage_state_changed'));
}

// Genera un ID único aleatorio
function generateId() {
    return 'id_' + Math.random().toString(36).substr(2, 9);
}

// Agrega un jugador y lo guarda
function addPlayer(playerData) {
    const state = getAppState();
    const newPlayer = {
        id: generateId(),
        name: playerData.name || 'Nuevo Jugador',
        nickname: playerData.nickname || playerData.name || 'Jugador',
        number: parseInt(playerData.number) || 99,
        position: playerData.position || 'Defensa',
        photo: playerData.photo || null, // Base64
        stats: {
            goals: 0,
            assists: 0,
            minutes: 0,
            yellowCards: 0,
            redCards: 0,
            matchesPlayed: 0
        },
        matchesHistory: []
    };
    state.players.push(newPlayer);
    
    // Añadirlo automáticamente a la banca en la alineación activa
    if (state.activeLineup && state.activeLineup.bench) {
        state.activeLineup.bench.push(newPlayer.id);
    }

    saveAppState(state);
    return newPlayer;
}

// Actualiza los datos de un jugador
function updatePlayer(id, updatedData) {
    const state = getAppState();
    const idx = state.players.findIndex(p => p.id === id);
    if (idx !== -1) {
        state.players[idx] = {
            ...state.players[idx],
            ...updatedData,
            // Proteger las estadísticas de sobreescritura directa no deseada
            stats: updatedData.stats ? { ...state.players[idx].stats, ...updatedData.stats } : state.players[idx].stats
        };
        saveAppState(state);
        return state.players[idx];
    }
    return null;
}

// Elimina un jugador
function deletePlayer(id) {
    const state = getAppState();
    state.players = state.players.filter(p => p.id !== id);
    
    // Quitarlo de la alineación activa
    if (state.activeLineup) {
        // Quitar de las posiciones titulares
        for (let pos in state.activeLineup.positions) {
            if (state.activeLineup.positions[pos] === id) {
                state.activeLineup.positions[pos] = null;
            }
        }
        // Quitar de la banca
        state.activeLineup.bench = state.activeLineup.bench.filter(benchId => benchId !== id);
    }
    
    saveAppState(state);
}

// Guarda una formación táctica personalizada
function saveCustomFormation(name, positions) {
    const state = getAppState();
    state.formations[name] = positions;
    state.activeFormation = name;
    saveAppState(state);
}

// Elimina una formación personalizada (no se pueden eliminar las estándar)
function deleteFormation(name) {
    if (['4-4-2', '4-3-3', '3-5-2', '4-2-3-1'].includes(name)) return false;
    const state = getAppState();
    if (state.formations[name]) {
        delete state.formations[name];
        state.activeFormation = '4-4-2';
        saveAppState(state);
        return true;
    }
    return false;
}

// Actualiza los colores y diseños de las equipaciones
function updateKitColors(kitType, kitData) {
    const state = getAppState();
    if (state.kits[kitType]) {
        state.kits[kitType] = {
            ...state.kits[kitType],
            ...kitData
        };
        saveAppState(state);
        return true;
    }
    return false;
}

// Añade un nuevo partido y recalcula las estadísticas de todos los jugadores implicados
function addMatch(matchData) {
    const state = getAppState();
    const newMatch = {
        id: generateId(),
        opponent: matchData.opponent || 'Rival',
        date: matchData.date || new Date().toISOString().split('T')[0],
        goalsXeraco: parseInt(matchData.goalsXeraco) || 0,
        goalsOpponent: parseInt(matchData.goalsOpponent) || 0,
        played: true,
        lineup: matchData.lineup || [], // IDs de jugadores en cancha/convocados
        events: matchData.events || [] // Goles, asistencias, tarjetas, sustituciones
    };

    state.matches.push(newMatch);

    // RECALCULAR estadísticas de jugadores a partir de este partido
    // matchData.playerMinutes: objeto { [playerId]: minutes } asignado desde el logger
    // matchData.playerStatsInMatch: estadísticas individuales de este partido concreto
    
    if (matchData.playerMinutes) {
        for (let playerId in matchData.playerMinutes) {
            const player = state.players.find(p => p.id === playerId);
            if (player) {
                const mins = parseInt(matchData.playerMinutes[playerId]) || 0;
                if (mins > 0) {
                    player.stats.minutes += mins;
                    player.stats.matchesPlayed += 1;
                }
                
                // Recopilar goles, asistencias y tarjetas de este partido para este jugador
                let matchGoals = 0;
                let matchAssists = 0;
                let matchYellow = 0;
                let matchRed = 0;

                newMatch.events.forEach(ev => {
                    if (ev.type === 'goal' && ev.player === playerId) matchGoals++;
                    if (ev.type === 'goal' && ev.assistant === playerId) matchAssists++;
                    if (ev.type === 'card' && ev.player === playerId) {
                        if (ev.cardType === 'yellow') matchYellow++;
                        if (ev.cardType === 'red') matchRed++;
                    }
                });

                player.stats.goals += matchGoals;
                player.stats.assists += matchAssists;
                player.stats.yellowCards += matchYellow;
                player.stats.redCards += matchRed;

                // Añadir al historial personal de partidos
                player.matchesHistory.push({
                    matchId: newMatch.id,
                    opponent: newMatch.opponent,
                    date: newMatch.date,
                    goalsXeraco: newMatch.goalsXeraco,
                    goalsOpponent: newMatch.goalsOpponent,
                    minutesPlayed: mins,
                    goals: matchGoals,
                    assists: matchAssists,
                    yellowCards: matchYellow,
                    redCards: matchRed
                });
            }
        }
    }

    saveAppState(state);
    return newMatch;
}

// Elimina un partido y resta las estadísticas que aportó a los jugadores
function deleteMatch(matchId) {
    const state = getAppState();
    const matchIdx = state.matches.findIndex(m => m.id === matchId);
    if (matchIdx === -1) return false;

    const match = state.matches[matchIdx];
    
    // Restar de las estadísticas acumuladas de los jugadores
    state.players.forEach(player => {
        // Buscar el partido en su historial
        const histIdx = player.matchesHistory.findIndex(h => h.matchId === matchId);
        if (histIdx !== -1) {
            const hist = player.matchesHistory[histIdx];
            
            player.stats.minutes = Math.max(0, player.stats.minutes - hist.minutesPlayed);
            player.stats.matchesPlayed = Math.max(0, player.stats.matchesPlayed - 1);
            player.stats.goals = Math.max(0, player.stats.goals - hist.goals);
            player.stats.assists = Math.max(0, player.stats.assists - hist.assists);
            player.stats.yellowCards = Math.max(0, player.stats.yellowCards - hist.yellowCards);
            player.stats.redCards = Math.max(0, player.stats.redCards - hist.redCards);

            // Eliminar de su historial
            player.matchesHistory.splice(histIdx, 1);
        }
    });

    state.matches.splice(matchIdx, 1);
    saveAppState(state);
    return true;
}

// Exporta los datos completos en JSON
function exportData() {
    const state = getAppState();
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `cd_xeraco_backup_${new Date().toISOString().split('T')[0]}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}

// Importa los datos completos desde un archivo JSON
function importData(jsonString) {
    try {
        const parsed = JSON.parse(jsonString);
        if (parsed.players && parsed.matches && parsed.kits && parsed.formations) {
            saveAppState(parsed);
            return true;
        }
    } catch (e) {
        console.error("Error al importar JSON:", e);
    }
    return false;
}

// Renderiza un SVG dinámico de la camiseta del club según su tipo
// kitType: 'home', 'away', 'goalkeeper'
// number: dorsal del jugador (opcional)
// name: nombre/apodo del jugador (opcional)
function generateJerseySVG(kitType, number = '', name = '', size = 60) {
    const state = getAppState();
    const kit = state.kits[kitType] || state.kits.home;
    const primary = kit.primary;
    const secondary = kit.secondary;
    const stroke = kit.secondary;
    const textFill = kit.numbers;
    
    let patternSVG = '';
    
    if (kit.pattern === 'stripes') {
        patternSVG = `
            <defs>
                <pattern id="stripes-${kitType}" width="20" height="20" patternUnits="userSpaceOnUse">
                    <rect width="10" height="20" fill="${primary}" />
                    <rect x="10" width="10" height="20" fill="${secondary}" />
                </pattern>
            </defs>
            <path d="M 15,10 C 25,0 75,0 85,10 L 95,30 C 97,35 90,40 85,35 L 80,30 L 80,85 C 80,88 77,90 73,90 L 27,90 C 23,90 20,88 20,85 L 20,30 L 15,35 C 10,40 3,35 5,30 Z" fill="url(#stripes-${kitType})" stroke="${stroke}" stroke-width="2"/>
        `;
    } else if (kit.pattern === 'hoops') {
        patternSVG = `
            <defs>
                <pattern id="hoops-${kitType}" width="20" height="20" patternUnits="userSpaceOnUse">
                    <rect width="20" height="10" fill="${primary}" />
                    <rect y="10" width="20" height="10" fill="${secondary}" />
                </pattern>
            </defs>
            <path d="M 15,10 C 25,0 75,0 85,10 L 95,30 C 97,35 90,40 85,35 L 80,30 L 80,85 C 80,88 77,90 73,90 L 27,90 C 23,90 20,88 20,85 L 20,30 L 15,35 C 10,40 3,35 5,30 Z" fill="url(#hoops-${kitType})" stroke="${stroke}" stroke-width="2"/>
        `;
    } else { // solid
        patternSVG = `
            <path d="M 15,10 C 25,0 75,0 85,10 L 95,30 C 97,35 90,40 85,35 L 80,30 L 80,85 C 80,88 77,90 73,90 L 27,90 C 23,90 20,88 20,85 L 20,30 L 15,35 C 10,40 3,35 5,30 Z" fill="${primary}" stroke="${stroke}" stroke-width="2"/>
        `;
    }

    // Cuello
    const collar = `<path d="M 38,10 C 38,18 62,18 62,10 Z" fill="${secondary}" stroke="${stroke}" stroke-width="1"/>`;
    
    // Mangas bordes
    const sleeves = `
        <path d="M 5,30 L 15,35" stroke="${stroke}" stroke-width="2" />
        <path d="M 95,30 L 85,35" stroke="${stroke}" stroke-width="2" />
    `;

    // Nombre y número
    const numberText = number !== '' ? `<text x="50" y="58" font-family="'Lexend', sans-serif" font-weight="700" font-size="28" fill="${textFill}" text-anchor="middle" dominant-baseline="middle">${number}</text>` : '';
    const nameText = name !== '' ? `<text x="50" y="80" font-family="'Lexend', sans-serif" font-weight="600" font-size="9" fill="${textFill}" text-anchor="middle">${name.toUpperCase().substring(0, 10)}</text>` : '';

    return `
        <svg width="${size}" height="${size}" viewBox="0 0 100 100" class="jersey-svg" style="display:block; overflow:visible;">
            ${patternSVG}
            ${collar}
            ${sleeves}
            ${numberText}
            ${nameText}
        </svg>
    `;
}

// Exportar las funciones para su uso en los otros scripts de página
window.CDXeracoState = {
    getAppState,
    saveAppState,
    addPlayer,
    updatePlayer,
    deletePlayer,
    saveCustomFormation,
    deleteFormation,
    updateKitColors,
    addMatch,
    deleteMatch,
    exportData,
    importData,
    generateJerseySVG,
    DEFAULT_FORMATIONS
};
