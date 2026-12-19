# The Mosquito Project • Field notes

Open preview.html in a browser after extracting the folder. Move the pointer near the small mosquitoes. The preview runs offline with a sample swarm and a placeholder dialog. It saves no data. Leave this demo out of the production site.

## Add the illustrations to the existing React and Vite site

1. Copy FieldNotes.tsx, field-notes.css, mosquito.webp and wing.webp together into src/field-notes/.
2. Import the component in the hero file, adjusting the path for its location.

```tsx
import FieldNotes from './field-notes/FieldNotes'
```

3. Append tmp-hero to the existing hero wrapper's classes. Make sure it is positioned (use position: relative if currently static). Place <FieldNotes /> as its first child, alongside the existing swarm and copy. Keep the original wrapper and all its listeners.

```tsx
<section className="hero tmp-hero">
  <FieldNotes />
  {/* Existing small mosquito swarm, heading, tagline and button stay here */}
</section>
```

The example shows placement only. Preserve the site's actual classes, attributes and children. No extra dependencies are needed. The layer clips its own art and ignores pointer events. If the canvas paints an opaque rectangle, move its background colour to the hero and clear the canvas to transparency while preserving the existing repel behaviour. Keep any opaque background on the hero itself, behind the artwork. Check any existing negative z-index layers so the swarm draws above the artwork. If a dialog is inside the hero, check that it still appears above other sections.

## Adjust and check

Change --tmp-specimen-ink and --tmp-wing-ink in field-notes.css for lighter or bolder illustrations. The note uses available local cursive fonts. Narrow or short screens omit the annotation and dashed path. Adjust their breakpoints to match the actual hero height. Neither drawing moves. The preview canvas is independent of the React component.

Run the project's build and inspect the homepage at desktop and phone widths. Check that the swarm still repels near the illustrated corners, the heading stays unobstructed, and the original survey opens once via mouse, touch and keyboard. To undo, remove the component, its import and the added class.
