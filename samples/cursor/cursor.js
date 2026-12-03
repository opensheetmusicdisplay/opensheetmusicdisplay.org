osmd.cursor.show();
osmd.cursor.next();
const notes = osmd.cursor.NotesUnderCursor();
console.log(notes.map((note) => (note.isRest() ? 'rest' : note.Pitch.ToStringShort(3))));
osmd.cursor.reset();
