# Hair It Is — Initial Website Color System

Status: Approved starting palette based directly on the finished black, ruby red, and warm ivory logo. This system can be refined during the website build without changing the core brand colors.

## Core brand colors

| Token | Hex | Primary use |
| --- | --- | --- |
| Ruby Red | `#B2081B` | Primary buttons, links, active states, accents, highlights |
| Ink Black | `#121212` | Headlines, body copy, navigation, dark sections |
| Warm Ivory | `#FAEFE9` | Main page background and signature brand surface |

## Supporting website colors

| Token | Hex | Primary use |
| --- | --- | --- |
| Deep Ruby | `#870614` | Button hover/pressed states and selected controls |
| Soft Blush | `#F6E1DE` | Alternating sections, testimonial cards, subtle callouts |
| Warm White | `#FFFDFC` | Cards, forms, galleries, and elevated surfaces |
| Muted Cocoa | `#675A55` | Secondary copy, captions, dates, metadata |
| Warm Border | `#D9C9C1` | Dividers, card outlines, form fields |

## Recommended balance

- 65–70% warm ivory and warm-white surfaces
- 20–25% ink-black typography and structural elements
- 5–10% ruby red accents and actions
- Use soft blush sparingly to separate sections without making the site feel overly pink.

## Usage rules

- Ink Black is the default text color on ivory, white, and blush.
- Ruby Red is the primary action color. Use white text on solid ruby buttons.
- Deep Ruby is reserved for hover, pressed, and selected states.
- Avoid large uninterrupted red backgrounds; red should feel intentional and energetic.
- Do not introduce pure cool gray. Supporting neutrals should retain a warm undertone.
- Keep the logo on warm ivory, warm white, transparent, or other backgrounds with sufficient contrast.

## Accessibility checks

| Pairing | Contrast ratio | Result |
| --- | ---: | --- |
| Ink Black on Warm Ivory | 16.58:1 | AAA |
| Ruby Red on Warm Ivory | 6.31:1 | AA for normal text; AAA for large text |
| White on Ruby Red | 7.13:1 | AAA |
| Muted Cocoa on Warm Ivory | 5.86:1 | AA |
| White on Deep Ruby | 10.16:1 | AAA |

## CSS variables

```css
:root {
  --background: #faefe9;
  --foreground: #121212;

  --surface: #fffdfc;
  --surface-muted: #f6e1de;

  --primary: #b2081b;
  --primary-hover: #870614;
  --primary-foreground: #ffffff;

  --muted-foreground: #675a55;
  --border: #d9c9c1;
  --focus-ring: #b2081b;
}
```

## Initial visual direction

The site should feel confident, polished, welcoming, and modern rather than overly glamorous. Warm ivory provides softness, black supplies professionalism, and ruby red gives the brand enough energy to feel memorable. Photography should remain the visual focus; the red supports calls to action instead of competing with finished-hair imagery.
