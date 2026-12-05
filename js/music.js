/**
 * 圣诞节八音盒背景配乐（纯 Web Audio API 合成，零外链、离线可用）。
 * 旋律编排：Jingle Bells + We Wish You a Merry Christmas 柔和循环。
 */

const NOTE_FREQ = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
    C3: 130.81, F3: 174.61, G3: 196.00, A3: 220.00, D3: 146.83, E3: 164.81,
};

// [主旋律音符, 拍数, 低音伴奏(可选)]
const MELODY = [
    // --- Jingle Bells (副歌) ---
    ['E5', 1, 'C3'], ['E5', 1], ['E5', 2, 'G3'],
    ['E5', 1, 'C3'], ['E5', 1], ['E5', 2, 'G3'],
    ['E5', 1, 'C3'], ['G5', 1], ['C5', 1.5, 'E3'], ['D5', 0.5],
    ['E5', 4, 'C3'],

    ['F5', 1, 'F3'], ['F5', 1], ['F5', 1.5, 'C3'], ['F5', 0.5],
    ['F5', 1, 'C3'], ['E5', 1], ['E5', 1, 'G3'], ['E5', 0.5], ['E5', 0.5],
    ['E5', 1, 'D3'], ['D5', 1], ['D5', 1, 'G3'], ['E5', 1],
    ['D5', 2, 'G3'], ['G5', 2, 'G3'],

    ['E5', 1, 'C3'], ['E5', 1], ['E5', 2, 'G3'],
    ['E5', 1, 'C3'], ['E5', 1], ['E5', 2, 'G3'],
    ['E5', 1, 'C3'], ['G5', 1], ['C5', 1.5, 'E3'], ['D5', 0.5],
    ['E5', 4, 'C3'],

    ['F5', 1, 'F3'], ['F5', 1], ['F5', 1.5, 'C3'], ['F5', 0.5],
    ['F5', 1, 'C3'], ['E5', 1], ['E5', 1, 'G3'], ['E5', 0.5], ['E5', 0.5],
    ['G5', 1, 'G3'], ['G5', 1], ['F5', 1, 'G3'], ['D5', 1],
    ['C5', 3.5, 'C3'], [null, 0.5],

    // --- We Wish You a Merry Christmas ---
    ['G4', 1, 'C3'],
    ['C5', 1, 'C3'], ['C5', 0.5], ['D5', 0.5], ['C5', 0.5], ['B4', 0.5],
    ['A4', 1, 'F3'], ['A4', 1], ['A4', 1],
    ['D5', 1, 'G3'], ['D5', 0.5], ['E5', 0.5], ['D5', 0.5], ['C5', 0.5],
    ['B4', 1, 'G3'], ['G4', 1], ['G4', 1],
    ['E5', 1, 'A3'], ['E5', 0.5], ['F5', 0.5], ['E5', 0.5], ['D5', 0.5],
    ['C5', 1, 'F3'], ['A4', 1], ['G4', 0.5], ['G4', 0.5],
    ['A4', 1, 'D3'], ['D5', 1, 'G3'], ['B4', 1],
    ['C5', 3, 'C3'], [null, 1],
];

const BEAT_SEC = 0.42;

let audioCtx = null;
let masterGain = null;
let playing = false;
let timerId = null;
let noteIndex = 0;
let nextNoteTime = 0;

function ensureContext() {
    if (!audioCtx) {
        const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
        audioCtx = new AudioContextCtor();
        masterGain = audioCtx.createGain();
        masterGain.gain.value = 0.24;
        masterGain.connect(audioCtx.destination);
    }
    if (audioCtx.state === 'suspended') {
        audioCtx.resume();
    }
}

/** 模拟晶莹柔和的八音盒 / 钢片琴音色。 */
function playTone(freq, startTime, duration, volume = 0.26, isBass = false) {
    if (!audioCtx || !masterGain || !freq) return;

    const osc = audioCtx.createOscillator();
    const harmonic = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    const harmonicGain = audioCtx.createGain();

    osc.type = isBass ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, startTime);

    harmonic.type = 'sine';
    harmonic.frequency.setValueAtTime(freq * (isBass ? 2 : 3), startTime);
    harmonicGain.gain.setValueAtTime(isBass ? 0.08 : 0.06, startTime);

    const decay = Math.max(duration * 1.4, isBass ? 0.9 : 0.55);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + decay);

    osc.connect(gain);
    harmonic.connect(harmonicGain);
    harmonicGain.connect(gain);
    gain.connect(masterGain);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + decay + 0.05);
    harmonic.stop(startTime + decay + 0.05);
}

function scheduler() {
    if (!playing || !audioCtx) return;

    while (nextNoteTime < audioCtx.currentTime + 0.25) {
        const [note, beats, bass] = MELODY[noteIndex];
        const dur = beats * BEAT_SEC;

        if (note && NOTE_FREQ[note]) {
            playTone(NOTE_FREQ[note], nextNoteTime, dur, 0.28, false);
        }
        if (bass && NOTE_FREQ[bass]) {
            playTone(NOTE_FREQ[bass], nextNoteTime, dur * 1.8, 0.14, true);
        }

        nextNoteTime += dur;
        noteIndex = (noteIndex + 1) % MELODY.length;
    }

    timerId = window.setTimeout(scheduler, 80);
}

export function isMusicPlaying() {
    return playing;
}

export function toggleMusic() {
    if (playing) {
        stopMusic();
        return false;
    }
    startMusic();
    return true;
}

export function startMusic() {
    ensureContext();
    if (playing) return;
    playing = true;
    nextNoteTime = audioCtx.currentTime + 0.05;
    scheduler();
}

export function stopMusic() {
    playing = false;
    if (timerId !== null) {
        clearTimeout(timerId);
        timerId = null;
    }
}
