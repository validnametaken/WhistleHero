# WhistleHero — Comprehensive Master Project Plan

## 1. Executive Summary & Vision
**WhistleHero** is a gamified, interactive web application ("Guitar Hero for whistling") that teaches users how to whistle melodies accurately. Users import standard MIDI files (`.mid`), which the app automatically parses, transposes into human whistling range, and transforms into a falling-notes rhythm game. As the user whistles into their microphone, real-time DSP (Digital Signal Processing) analyzes their pitch, timing, and duration, providing instant visual feedback and score calculation.

---

## 2. Complete End-to-End Architecture

```
┌────────────────────────────────────────────────────────────────────────┐
│                        1. Song Input & Parsing                         │
│  - User drops/selects .mid file                                        │
│  - @tonejs/midi parses binary data                                     │
│  - Track selector identifies lead melody track                         │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   2. Arranger & Transposition Engine                   │
│  - Monophonic filter (extracts highest note of polyphonic slices)      │
│  - Range check (~300Hz to 2500Hz / MIDI 55 to 96)                      │
│  - Auto-transposition (octave shifts if out of comfortable range)      │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   3. Game Loop & Falling Notes UI                      │
│  - HTML5 Canvas / RequestAnimationFrame rendering loop                 │
│  - Scrolling piano roll (falling note bars hitting a "strike line")    │
│  - Audio backing track / Synthesized MIDI playback                     │
└───────────────────────────────────┬────────────────────────────────────┘
                                    ▲
                                    │ Real-time match feedback & score
┌───────────────────────────────────┴────────────────────────────────────┐
│                    4. Real-Time Audio DSP & Scoring                    │
│  - Web Audio API (getUserMedia microphone stream)                      │
│  - Auto-correlation / YIN pitch estimation                             │
│  - Hit testing: Pitch accuracy (cents), Timing (ms), Duration (hold)   │
└────────────────────────────────────────────────────────────────────────┘
```

---

## 3. Detailed Phase Specifications

### Phase 1: Core Pitch Detection & Tuner (Completed Prototype)
* **Goal**: Establish reliable real-time frequency estimation and note feedback.
* **Tech**: JavaScript, Web Audio API (`AnalyserNode`, `Float32Array`), Auto-correlation algorithm.
* **Deliverables**: 
  * Live microphone audio stream handling.
  * Fundamental frequency ($F_0$) extraction.
  * Hertz to Musical Note conversion (`noteFromPitch`, cents calculation).
  * Real-time visual feedback box (Too flat, Spot on, Too sharp).

### Phase 2: MIDI Parsing & Melody Arranger
* **Goal**: Convert arbitrary MIDI files into clean, monophonic whistling note sequences.
* **Tech**: `@tonejs/midi` library running in browser or Node.js.
* **Pipeline**:
  1. **Load**: Parse `.mid` file into structured JSON tracks.
  2. **Track Scoring**: Heuristic scan of tracks to find the melody (highest average note density and pitch range).
  3. **Polyphony Flattening**: If multiple notes play simultaneously, retain only the top voice (melody line).
  4. **Transposition Check**: Scan notes against human whistling limits (approx. MIDI note 55 [G3] to 96 [C7]). If the song is too low or high, shift all notes up/down by whole octaves (±12 semitones).
  5. **Output Schema**:
     ```json
     {
       "title": "Song Title",
       "tempo": 120,
       "notes": [
         { "midi": 60, "note": "C4", "time": 0.0, "duration": 0.5 },
         { "midi": 62, "note": "D4", "time": 0.5, "duration": 0.5 },
         { "midi": 64, "note": "E4", "time": 1.0, "duration": 1.0 }
       ]
     }
     ```

### Phase 3: The "Guitar Hero" Game Loop & Scoring
* **Goal**: Build the interactive falling-notes rhythm game synchronized with microphone input.
* **UI Design**:
  * **HTML5 Canvas**: Vertical or horizontal scrolling lanes where notes appear as colored bars moving toward a target "Strike Line".
  * **Visual Cues**: Notes glow green when hit correctly, red or grey when missed.
* **Hit-Testing Engine**:
  * **Pitch Accuracy**: Whistled frequency must be within ±35 cents of the target note.
  * **Timing Window**: Note starts within ±200ms of the target start time.
  * **Duration / Hold**: Points awarded continuously while the note is sustained.
* **Scoring System**:
  * Performance tiers: *Perfect* (Green), *Good* (Yellow), *Miss* (Red).
  * Streak multiplier (e.g., 2x, 4x) for consecutive hits.
  * End-of-song summary screen (Accuracy %, Total Score, Star Rating 1-5).

### Phase 4: Content Library & Practice Features
* **Goal**: Provide a polished, user-friendly practice environment.
* **Features**:
  * **Built-in Song Library**: 5-10 pre-loaded classic whistling tunes (e.g., *The Good, the Bad and the Ugly*, *Twinkle Twinkle Little Star*, classical themes).
  * **Practice Controls**:
    * **Tempo Slider**: Slow down playback speed to 50% or 75% for difficult passages.
    * **Loop Measure**: Select a range of bars to repeat indefinitely until mastered.
    * **Freestyle Tuner Mode**: Free-play mode without a backing score for warm-ups.
  * **Custom Import**: Drag-and-drop zone for users to upload their own `.mid` files.

---

## 4. Implementation Milestone Roadmap

| Task ID | Phase | Milestone / Task Description | Status |
| :--- | :--- | :--- | :--- |
| **TSK-001** | Phase 1 | Browser-based pitch detection prototype (`index.html`) | **Completed** |
| **TSK-002** | Phase 2 | MIDI parser & monophonic lead extraction module | **Completed** |
| **TSK-003** | Phase 2 | Automatic whistling range transposition engine | **Completed** |
| **TSK-004** | Phase 3 | HTML5 Canvas falling-notes timeline visualizer | **Completed** |
| **TSK-005** | Phase 3 | Real-time hit-testing (pitch, timing, duration scoring) | **Completed** |
| **TSK-006** | Phase 4 | Built-in song catalog & sample test files (`jingle-bells.mid`) | **Completed** |
| **TSK-007** | Phase 4 | Drag-and-drop custom `.mid` file importer | **Completed** |
| **TSK-008** | Phase 5 | Standalone Warm-Up Tuner mode with live pitch needle | **Completed** |
| **TSK-009** | Phase 5 | End-of-song summary modal with star rating & accuracy % | **Completed** |
| **TSK-013** | Phase 6 | Target Bullseye Pitch Acuity drills | **Completed** |
| **TSK-014** | Phase 6 | Breath Stability & Long Tone sustainer timer | **Completed** |
| **TSK-015** | Phase 6 | Call & Response "Whistle Echo" ear training | **Completed** |
| **TSK-016** | Phase 6 | Tempo Ramp-Up Staircase mode | **Completed** |
