import './field-notes.css'

/** Decorative sibling of the existing swarm. The hero needs the tmp-hero class. */
export default function FieldNotes() {
  return (
    <div className="tmp-notes" aria-hidden="true">
      <div className="tmp-notes__specimen" />
      <div className="tmp-notes__wing" />
      <div className="tmp-notes__note">
        the usual suspect
        <svg viewBox="0 0 100 50" fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" focusable="false">
          <path d="M90 3Q69 44 5 40M18 30L5 40L20 48" />
        </svg>
      </div>
      <svg className="tmp-notes__trail" viewBox="0 0 440 106" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="5 7" focusable="false">
        <path d="M-3 91 C60 23 143 120 206 67 C263 18 187 4 188 49 C190 102 338 83 432 10" />
      </svg>
    </div>
  )
}
