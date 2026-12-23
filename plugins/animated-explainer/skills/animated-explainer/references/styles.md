# Style presets

Built into `template/src/styles.ts`. Use the name in `storyboard.json` → `"style": "<name>"`,
or pass an inline object with the same keys to make a custom style.

| Name          | Look                                                          | Good for                    |
|---------------|---------------------------------------------------------------|-----------------------------|
| `clean-light` | White/grey background, near-black text, warm orange accent    | Tutorials, product explainers |
| `dark-keynote`| Near-black background, white text, violet accent, glow cards  | Tech launches, keynotes      |
| `paper`       | Cream paper, ink-brown text, serif headings, muted green      | Storytelling, history, essays |
| `bold-pop`    | Saturated yellow background, black text, hot pink accent      | Social-first reels, hooks    |

## Building a custom style from reference images

When the user gives images they like:
1. Look at each image and note: background tone, main text colour, 1 accent colour, card/surface
   colour, and whether the type feels geometric sans, humanist sans, serif or handwritten.
2. Map that to keys: `bg`, `fg`, `muted` (secondary text), `accent`, `card`, `font`
   (a CSS font-family stack; load web fonts with `@remotion/google-fonts` if needed), `radius`
   (0 for sharp/editorial, 16–32 for friendly).
3. Check contrast: `fg` on `bg` and `fg` on `card` must be easy to read on a phone.
4. Show the user one still (`npx remotion still`) of the title scene before rendering everything.
