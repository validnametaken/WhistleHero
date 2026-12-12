# Engineering Tasks — Whistle Coach

## Epic: WhistleHero (Guitar Hero for Whistling)

### Phase 1: Core Pitch Detection & Tuner
- [x] **TSK-001**: Build a browser-based real-time whistling pitch detector and note-checker prototype (`index.html`).

### Phase 2: Song Parsing & Melody Arranger
- [x] **TSK-002**: Design MIDI parser and monophonic lead extraction module (`index.html` updated with `@tonejs/midi`).
- [x] **TSK-003**: Implement automatic range transposition for human whistling limits.

### Phase 3: The "Guitar Hero" Game Loop & Scoring
- [x] **TSK-004**: Build HTML5 Canvas falling-notes timeline visualizer (`index.html`).
- [x] **TSK-005**: Implement real-time hit-testing (pitch + timing + duration scoring).

### Phase 4: Content Library & Practice Features
- [x] **TSK-006**: Create built-in song catalog and sample test files (`jingle-bells.mid`).
- [x] **TSK-007**: Implement drag-and-drop custom MIDI file importer.

### Phase 7: Mobile Compatibility & Debugging
- [x] **TSK-017**: Whistler Range Finder & Vocal Range persistence (`localStorage`).
- [ ] **TSK-018**: Fix iOS Safari tab navigation mode switching (Failed attempts 1-4: touchend handlers, container layout, safe localStorage wrappers, removing preventDefault; investigating mobile event delegation and view container visibility toggle).
