# Retro motion graphics film, drawn in code

A 36 second, 1920 x 1080 motion graphics film drawn entirely with HTML canvas and JavaScript. It starts as halftone pop art and turns into dithered pixel art, with a smooth black ball as the character all the way through.

It is a code recreation of an existing promo film, shared with permission. The logo, product name and the character's eyes are stand-ins. The video in `media/` carries the original soundtrack.

<img src="media/preview.webp" width="100%" alt="The whole film, playing without sound">

*The preview plays without sound. [Download the version with sound](https://github.com/keemfinity/retro-motion-film/raw/main/media/retro-motion-film.mp4) (36 seconds, 1280 x 720, 9 MB).*

## Run it yourself

Open `index.html` in Chrome. Press Play, drag the slider, or jump to a scene. Open `index.html?proof` for a second, 7 second film about baking bread, made with the same drawing code.

## Make the video file

You need Node.js, ffmpeg, and Chrome or Edge. There are no packages to install. If the browser is not found, set the `CHROME` environment variable to its full path.

```
node render.mjs --jobs 6
node encode.mjs
```

The film is written to `out/rebuild.mp4`. For the bread film:

```
node render.mjs --proof --out out/proof
node encode.mjs out/proof out/proof.mp4 out/proof.wav 166
```

Without a sound file the video is silent. To make the stand-in sound, run the commands below before `encode.mjs`. They need Python with numpy, and the first one also needs Windows, because the narration uses the voice built into it.

```
python audio/make_audio.py
python audio/make_proof_audio.py
```

## Change it

| What | Where |
|---|---|
| Words, colours, stand-in logo | `src/content.js` |
| Drawing tools: ink outlines, halftone dots, hatched shadows, dithering, 3D letters | `src/kit.js` |
| Block letter shapes | `src/lettering.js` |
| One file per scene or group of scenes | `src/scenes/` |
| Movement, one value per drawing | `src/tracks.js`, `src/hands.js`, `src/friends.js` |
| Order of scenes and playback | `src/main.js` |

The film runs at 24 frames per second and each drawing is held for two frames, so it has 436 drawings.

## The tools folder

`tools/` holds the Python scripts used to measure movement and check the result. They are working scripts, included for reference. Most need frames from a reference video in `all/` and data files made by the other scripts, so they will not run on their own. You do not need them to render the film.

## Licence

The code is under the MIT licence, see `LICENSE`. The letter outlines in `src/glyphs.js` were converted from the Inter typeface, which is under the SIL Open Font License, see `LICENSE-Inter-OFL.txt`. The original soundtrack in `media/retro-motion-film.mp4` belongs to its owner and is not covered by the MIT licence.
