const { Midi } = require('@tonejs/midi');
const fs = require('fs');

const midi = new Midi();
const track = midi.addTrack();

// Jingle Bells Chorus notes (simplified MIDI note numbers & timings in seconds at 120 BPM)
// E4 (64), G4 (67), C4 (60), D4 (62), F4 (65)
const notes = [
    { midi: 64, time: 0.0, duration: 0.4 }, // E
    { midi: 64, time: 0.5, duration: 0.4 }, // E
    { midi: 64, time: 1.0, duration: 0.9 }, // E
    { midi: 64, time: 2.0, duration: 0.4 }, // E
    { midi: 64, time: 2.5, duration: 0.4 }, // E
    { midi: 64, time: 3.0, duration: 0.9 }, // E
    { midi: 64, time: 4.0, duration: 0.4 }, // E
    { midi: 67, time: 4.5, duration: 0.4 }, // G
    { midi: 60, time: 5.0, duration: 0.4 }, // C
    { midi: 62, time: 5.5, duration: 0.4 }, // D
    { midi: 64, time: 6.0, duration: 1.9 }, // E
    
    { midi: 65, time: 8.0, duration: 0.4 }, // F
    { midi: 65, time: 8.5, duration: 0.4 }, // F
    { midi: 65, time: 9.0, duration: 0.4 }, // F
    { midi: 65, time: 9.5, duration: 0.4 }, // F
    { midi: 65, time: 10.0, duration: 0.4 }, // F
    { midi: 64, time: 10.5, duration: 0.4 }, // E
    { midi: 64, time: 11.0, duration: 0.4 }, // E
    { midi: 64, time: 11.5, duration: 0.2 }, // E
    { midi: 64, time: 11.8, duration: 0.2 }, // E
    { midi: 67, time: 12.0, duration: 0.4 }, // G
    { midi: 67, time: 12.5, duration: 0.4 }, // G
    { midi: 65, time: 13.0, duration: 0.4 }, // F
    { midi: 62, time: 13.5, duration: 0.4 }, // D
    { midi: 60, time: 14.0, duration: 2.0 }  // C
];

notes.forEach(n => {
    track.addNote({
        midi: n.midi,
        time: n.time,
        duration: n.duration,
        velocity: 0.8
    });
});

fs.writeFileSync('C:/ai/whistle/jingle-bells.mid', Buffer.from(midi.toArray()));
console.log('Successfully generated jingle-bells.mid');
