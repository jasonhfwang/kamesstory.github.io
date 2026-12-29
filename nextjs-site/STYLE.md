# Style guide

The site has two levels. **The homepage holds objects. A post holds a page.** Everything below follows from keeping those two apart while they share one voice.

## Principles

1. **Boxes mean "index".** A box on the homepage is something you can pick up and re-roll. Inside a post there are no boxes, cards, tints or rules.
2. **Names hang in the margin, words run in the column.** On a laptop, a heading sits to the left of the text it names. On a phone it sits directly above.
3. **Space separates.** The gap between two thoughts is about four times the gap between two paragraphs. If something needs a line to look separate, it needs more space.
4. **The text never jumps.** A post's text starts on the same left edge as the homepage's, so opening one feels like moving closer, not going elsewhere.
5. **Color is a signal, not a surface.** Bright blue with an underline means "you can go here". Deep blue names things. Aqua only appears when you touch something. Coral appears once, at the very end.

## Type

| Voice | Face | Where |
| --- | --- | --- |
| Names things | Space Grotesk | Titles and headings |
| Talks | Inter | All running text |
| Labels objects | IBM Plex Mono | Homepage boxes, code |

| Role | Phone | Laptop |
| --- | --- | --- |
| Post title | 34px, 600 | 48px, 600 |
| Heading | 21px, 600 | 18px, 600, in the margin |
| Text | 17px / 1.65 | 18px / 1.65 |
| Small | 15px, muted | 15px, muted |

Lines of text stay under about 70 characters.

## Color

| Token | Value | Use |
| --- | --- | --- |
| foreground | `#0a1628` | Text |
| deep | `#022480` | Titles and headings in posts. It is the water in the homepage photo |
| muted | `#5a7088` | Dates, labels |
| accent | `#0088ff` | Links |
| secondary | `#00d4ff` | Hover glow, selected text |
| tertiary | `#ff8c6b` | The tow float: one small square that ends a post |
| background | `#f7f9fc` with dots | Homepage |
| page | `#ffffff`, plain | Posts |

## Motion

A post fades up once when it opens. Nothing on it moves after that, apart from headings that stay in view while you read their text.
