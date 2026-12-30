# In This Town: how each video gets made

Short vertical cartoons (1080x1920, 25 to 40 seconds, 30 fps) for TikTok @korbsfromtown and the owner's YouTube channel.

## House rules

- Original only. Our own town, characters, script and jokes. Never copy another creator's video or use a known character, brand, game look or song.
- Clean: no bad words, nothing scary, mean, violent or gross. Friends and family follow this account.
- No background music. Narrator and sound effects only.
- Narrator: Kokoro `am_adam`, speed 1.0, then sped up 1.4x tape-style so the pitch rises (`voice.py` does this).
- First line starts with "In this town". One strange rule, three or four quick jokes, then a personal story with a twist in the last line.
- The opening shot carries a two-line title for the first 1.7 seconds, so it works as the cover.
- Cast: the kid (orange hoodie, curly hair), mom (teal, bun), dad (red, moustache), grandma, the dog, the neighbors.

## Files (example: the job swap episode)

- `voice.py`: script lines and pauses. Writes `voice.wav` and `tl.json` (line timings).
- `main.js`: the 3D kit (people, houses, rooms, pets, props) followed by one `shot(start, end, make)` per line. `B(i)` is the start of line i, `T0(i, 'word')` is when a word is said.
- `build.sh`: bundles `main.js` into `i.html`.
- `stills.py`: one test frame per line into `st/`. Look at them before rendering.
- `shot.py full 0 2 4`: renders those shots into `sc/`. Run two at once (even and odd shots).
- `snd.py`: sound effects plus voice into `mix.wav`.
- `finish.sh out.mp4`: joins everything.

## Setup in a fresh workspace

1. Copy this folder to a working directory, for example `/home/claude/ep`, and make `st` and `sc` folders in it.
2. `npm i three esbuild`
3. `pip install --break-system-packages kokoro-onnx soundfile scipy`
4. Download `kokoro-v1.0.onnx` and `voices-v1.0.bin` into it from
   `https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/`

For each new episode, keep the kit at the top of `main.js` (everything before `shot(0,B(1)`) and the code from `let cur=null;` down. Replace the shots, the highlight-word list `HOT`, the lines in `voice.py`, and the effects in `snd.py`.

## Check before posting

- Faces and speech bubbles are not cropped or covered by the captions (captions sit at about 77% down).
- Every shot rendered: the frame count matches the length.
- Picture and sound are the same length, and the volume is near -14 LUFS.

See `episodes.md` for what is done and what is next.
