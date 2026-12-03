const cursor = osmd.cursor;
cursor.reset();
while (!cursor.Iterator.EndReached) {
  const measure = cursor.Iterator.CurrentMeasureIndex + 1;
  const pitches = cursor
    .NotesUnderCursor()
    .filter((note) => !note.isRest())
    .map((note) => note.Pitch.ToStringShort(3));
  console.log(measure, pitches.join(' '));
  cursor.next();
}
