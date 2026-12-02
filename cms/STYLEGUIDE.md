# Studio style guide

## Thesis

**A quiet control room with one chromatic pulse.**

The CMS should feel like an editorial studio, not an admin template. The layout is consistent and calm; typography, rounded composition, and one yellow–green–blue spectrum create identity without competing with content.

## Color

| Token | Value | Role |
| --- | --- | --- |
| Canvas | `#F7F8F3` | Warm light page field |
| Surface | `#FFFFFF` | Editor and form surfaces |
| Ink | `#17221B` | Primary text and dark actions |
| Muted | `#667069` | Supporting text |
| Line | `#DCE3DA` | Borders and dividers |
| Blue | `#4A7DFF` | Primary action and focus |
| Green | `#68C988` | Positive/published signal |
| Yellow | `#F4D35E` | Warm accent |

The signature gradient is:

```css
linear-gradient(135deg, #f4d35e 0%, #68c988 48%, #4a7dff 100%)
```

Use it for:

- Studio mark
- One hero/accent orb
- Active navigation icon background
- Preview frame border
- Small “site pulse” fields

Never use it as a full-page background or as the only indicator of a status.

## Typography

- **Manrope** for navigation, forms, tables, controls, body copy.
- **Instrument Serif italic** for one editorial phrase in a heading.
- Compact uppercase labels for field groups and metadata.
- No more than one serif emphasis per heading.

## Shape and composition

- Sidebar: large outer radius and floating desktop surface.
- Cards: 1.25–1.75rem radii with thin borders.
- Inputs: softly rounded, not pill-shaped.
- Buttons, filters, tabs, status badges: pill-shaped.
- Images: rounded frames with varied aspect ratios.
- Avoid a page made only of identical square cards.
- Use asymmetry in the dashboard through a wide “site pulse” block and smaller supporting cards.
- Keep all editor pages on the same structural grid.

## Layout

- Desktop sidebar: `17rem`, floating with outer margin.
- Main content max width: `1440px`.
- Editor tabs stay sticky near the top.
- Preview tab is always third.
- Collection rows keep numbers, image, title, status, metadata, edit, and reorder controls.
- On mobile, navigation becomes a full-screen drawer; forms stack; preview remains usable at 390px.

## Editor behavior

- Show dirty state clearly.
- Disable publish while unsaved.
- Save bar remains visible without hiding content.
- PDFs are not supported as imagery.
- Media library includes dimensions, size, status, alt text, and attribution.
- Preview distinguishes Modified, Saved, and Published states with text, not color alone.

## Accessibility

- One `h1` per page.
- Visible `:focus-visible`.
- Controls have accessible names.
- Unsupported/disabled actions explain why.
- Keyboard access for tabs, forms, media selection, and dialogs.
- Respect reduced motion.
- Minimum contrast ratio 4.5:1 for body text.
- Support 320px width without horizontal page overflow.

## Motion

- 150–300ms for controls and tabs.
- No autoplay, scroll hijacking, or heavy entrance animation.
- Preview updates should not animate the iframe content unnecessarily.
- Reduced motion removes transitions.
