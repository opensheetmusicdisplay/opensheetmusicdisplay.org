import { IntervalTransposeCalculator } from 'opensheetmusicdisplay';

osmd.TransposeCalculator = new IntervalTransposeCalculator();
osmd.Sheet.Transpose = 3; // semitones: C major becomes E flat major
osmd.render();
