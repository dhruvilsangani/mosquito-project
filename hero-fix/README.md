# Homepage alignment fix

On your local working branch, replace the previously supplied MosquitoHero.tsx with the copy in this folder. Put hero-alignment.css beside it. The component imports the CSS. Keep the original field-notes.css, FieldNotes.tsx and artwork.

This assumes the existing .hero.tmp-hero wrapper and the original arrow SVG with a 0 0 100 50 viewBox. The CSS file alone can also be appended to the existing field-notes.css if you only want the shorter arrow and corrected canvas sizing.

Check the top-left corner and title on desktop, resize the window and hover near the text. At widths of 760px or less or heights of 540px or less the annotation stays hidden. The small mosquitoes fade near the text and specimen. The sketches, CTA and the repel calculation stay intact.
