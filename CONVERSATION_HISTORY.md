# WhistleHero — Project Conception & Conversation History

## Overview
This document records the genesis conversation and planning session for **WhistleHero** — an interactive gamified whistling coach ("Guitar Hero for whistling").

---

## Conversation Summary

### 1. Project Concept
* **User Goal**: Build an app that listens to whistling via the microphone and tells the user if they are hitting the correct notes.
* **Ultimate Vision**: A full rhythm game ("Guitar Hero for whistling") where users input sheet music or chord music, and the app converts it into a monophonic whistling song with falling notes, timing windows, and score tracking.

### 2. Market & Feasibility Analysis
* **Existing Tools**: Vocal pitch monitors, Yousician, Google "Hum to Search", and audio pitch trackers (CREPE, YIN, Aubio).
* **Whistling Characteristics**: Unlike human voice or polyphonic instruments, whistling is monophonic and close to a sine wave, making pitch detection via Auto-correlation or YIN algorithms exceptionally clean and reliable.

### 3. Core Features & Technical Design
* **Audio Capture & DSP**: Web Audio API (`getUserMedia`, `AnalyserNode`) combined with an Auto-correlation pitch estimation algorithm running in real-time.
* **Input Format**: Standard MIDI Files (`.mid`) chosen for their wide availability, ease of parsing (`@tonejs/midi`), and structured event data.
* **Arranger & Transposition**: Automatically scans MIDI tracks for the lead melody, flattens polyphony (taking the highest note of overlapping chords), and shifts notes into the human whistling range (~300 Hz to 2,500 Hz).
* **Game Loop & UI**: HTML5 Canvas falling-notes visualizer with real-time hit testing (pitch accuracy in cents, timing windows in ms, and hold duration).
* **Practice Suite**: Built-in song catalog, tempo adjustment, measure looping, and custom MIDI file import.

### 4. Implementation Artifacts Created
* `index.html`: Fully functional browser-based prototype featuring real-time pitch detection, frequency display, and visual note matching.
* `PROJECT_PLAN.md`: Comprehensive 4-phase master architecture and roadmap.
* `engineering-tasks.md`: Active task register tracking all epic phases.
