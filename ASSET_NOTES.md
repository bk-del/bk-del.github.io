# Asset notes

Every supplied asset was inspected before implementation. The source/reference files are unchanged.

| Source | Dimensions | Use |
| --- | --- | --- |
| `hero/brendan-ski-reference-front.png` | 709 × 1536 | Cropped screenshot borders; personal photography |
| `hero/brendan-ski-reference-back.png` | 709 × 1536 | Cropped screenshot borders; personal photography |
| `hero/brendan-ski-reference-snow.png` | 709 × 1536 | Cropped screenshot borders; personal photography |
| `hero/brendan-white-shell-reference.jpg` | 1080 × 1440 | Authoritative jacket reference |
| `robots/kenai.png` | 850 × 577 | Blue AUV; deterministic edge-connected white-background mask |
| `robots/koda.png` | 525 × 399 | Red/dark AUV; deterministic edge-connected white-background mask |
| `robots/arctos.png` | 808 × 610 | Open-frame water-launch photograph |
| `robots/garbage-collection-drone.png` | 832 × 547 | Original annotated capstone image |
| All five concept PNGs | 1672 × 941 | Visual direction; latest Concept 03 is the edit target |

## Alpine environment derivative

Tool: built-in imagegen, edit mode. Inputs: `concepts/concept-03-selected-area-removed.png` (edit target), `hero/brendan-white-shell-reference.jpg` (jacket reference).

Saved project asset: `public/assets/derived/alpine-clean-source.png`. Production derivatives: `public/assets/derived/alpine-hero.webp` and `public/assets/derived/alpine-mobile.webp`. The scene is illustrative, derived from the supplied concept; personal photography appears separately in Beyond Engineering. No real robot image was generated or replaced.

Final prompt:

> Use case: precise-object-edit. Asset type: clean cinematic alpine website background, landscape 16:9 at high resolution. Image 1 is the edit target, image 2 is a supporting jacket reference. Remove ALL typography, logos, navigation, buttons, cards, panels, icons, numbers, labels, signatures, interface graphics, and luminous blue route from image 1. Reconstruct the mountain scenery and sky naturally in their place, including the bottom quarter occupied by UI. Preserve the overall mountain composition, the skier's exact position at about 33% from the left, stance, scale, mustard-brown pants, navy backpack, helmet, goggles, skis and two properly held poles. Skier should wear the light-grey white technical shell shown in image 2. Preserve the right rising mountain peaks, twilight alpine atmosphere, snow foreground and clouds. Keep the left upper half largely quiet dark sky for real HTML overlay text. Reduce saturated electric blues and exaggerated milky way to natural deep navy, snow grey and muted ice-blue, with a subtle warm dusk horizon at left. Quiet, expansive, premium cinematic landscape. Do not add any text, letters, interfaces, lights, routes or graphic elements anywhere. This is the environment only.

All WebP files can be regenerated with `npm run assets`. No source image is overwritten by that script.

## ARVP evidence photographs — November 2026

Imported seven user-supplied JPEGs from `ARVP_Project_Photos.zip` into
`public/assets/arvp/` unchanged. Derived `arvp-6574.webp` through
`arvp-6580.webp` use EXIF rotation, bounded resizing, and WebP encoding only.
The supplied screenshots retain their original framing; no scene content was
synthesized. Captions describe visible subjects without assigning unconfirmed
old/new chronology or identifying a competition event. Original filenames
remain available for confirming those details with Brendan.

Brendan confirmed the layout chronology: IMG_6574 is the old layout,
IMG_6576 is the cardboard planning stage, and IMG_6575 is the new layout.
These three are displayed in that order. Event identification for IMG_6577
and the exact procedure in IMG_6580 remain unconfirmed.

Brendan also confirmed the remaining subjects: IMG_6580 shows the former
enclosure-opening procedure, IMG_6578 the battery pod, IMG_6579 the first
use of the battery pods, and IMG_6577 the 2024 competition flood recovery.
These confirmations supersede the earlier unconfirmed caption notes.

## Reader-focused display crops

`scripts/optimize-arvp.mjs` creates separate `arvp-*-display.webp` files for
page display. It removes screenshot framing and, for IMG_6580, the top Crop
interface overlay. Coordinates are explicit and reproducible. The original
JPEGs and earlier full-frame WebPs remain unchanged. Every displayed crop
links directly to its original JPEG. Confirmed layout order is 6574 → 6576 →
6575; the battery case uses 6580 → 6578 with first-use image 6579 in its details;
competition recovery uses 6577.
