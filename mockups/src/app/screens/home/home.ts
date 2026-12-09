import { Component, computed, input } from '@angular/core';
import { Ornament } from '../../ui/ornament/ornament';
import { TabBar } from '../../ui/tab-bar/tab-bar';

type StepState = 'done' | 'current' | 'locked';

interface Step {
  readonly state: StepState;
  readonly title: string;
  /** One catchy line that makes the User want to start the step. */
  readonly hook: string;
  /** Horizontal shift from the center of the path, in px, so the steps wind left and right. */
  readonly offset: number;
}

interface Unit {
  readonly number: number;
  readonly title: string;
  readonly steps: readonly Step[];
}

/** A step with its place on the path: the height of its row and the vertical center of its button, in px. */
interface PlacedStep extends Step {
  /** Identifies the step on the screen: `<unit number>-<step number>`, both from 1. */
  readonly id: string;
  readonly height: number;
  readonly centerY: number;
}

/** A unit laid out for drawing: its steps in rows, and the dotted line linking them. */
interface PlacedUnit extends Omit<Unit, 'steps'> {
  readonly steps: readonly PlacedStep[];
  /** Height of all the rows together, in px. */
  readonly height: number;
  /** SVG path through all the steps, drawn as a dotted line. */
  readonly line: string;
  /** Side of the path where the ornament goes: the one the path does not bend towards. */
  readonly ornamentSide: 'left' | 'right';
}

/** Width of the path, in px: the screen width less the 20px side padding. */
const PATH_WIDTH = 362;
/** Height of a step's row, in px. */
const ROW_HEIGHT = 104;

/** Gold medallion shared by reached steps: framed by a thin ring, lit from above, with a soft drop shadow. */
const MEDALLION =
  'text-forest-800 outline-2 outline-offset-[3px] outline-gold-200/70 active:translate-y-0.5 ' +
  'shadow-[inset_0_2px_0_rgb(255_255_255/0.55),inset_0_-3px_0_rgb(0_0_0/0.12),0_3px_0_var(--color-gold-600),0_10px_24px_rgb(0_0_0/0.35)]';

/** Classes of a step's button, by state. */
const STEP_CLASSES: Record<StepState, string> = {
  done: `size-[70px] bg-gradient-to-b from-gold-400 via-gold-500 to-gold-600 ${MEDALLION}`,
  current:
    `size-20 bg-gradient-to-b from-gold-200 via-gold-300 to-gold-500 ${MEDALLION} ` +
    'drop-shadow-[0_0_18px_rgb(214_181_116/0.55)]',
  // Padlock: solid #6a776e, the color of cream-50 at 35% over forest-900, so it looks dim without being see-through
  locked:
    'size-[70px] cursor-not-allowed border border-cream-50/15 bg-forest-900 text-[#6a776e] ' +
    'shadow-[inset_0_1px_0_rgb(255_255_255/0.08),0_3px_0_rgb(0_0_0/0.25),0_8px_18px_rgb(0_0_0/0.25)]',
};

const UNITS: readonly Unit[] = [
  {
    number: 1,
    title: 'Getting started',
    steps: [
      {
        state: 'done',
        offset: 0,
        title: 'Why you are here',
        hook: 'Five minutes to find the one reason that will keep you going.',
      },
      {
        state: 'done',
        offset: -48,
        title: 'Set your goal',
        hook: 'A goal you can say out loud is a goal you can reach.',
      },
      {
        state: 'done',
        offset: -72,
        title: 'Pick a time',
        hook: 'The best time to practice is the one you never have to think about.',
      },
      {
        state: 'current',
        offset: -48,
        title: 'Your first win',
        hook: 'Small wins stack up. Let us get your first one today.',
      },
      {
        state: 'locked',
        offset: 0,
        title: 'Track your progress',
        hook: 'See how far you have come, one day at a time.',
      },
      {
        state: 'locked',
        offset: 48,
        title: 'Bounce back',
        hook: 'Missed a day? Here is how to pick up right where you left off.',
      },
      {
        state: 'locked',
        offset: 0,
        title: 'Week one review',
        hook: 'Look back on your first week and lock in what worked.',
      },
    ],
  },
  {
    number: 2,
    title: 'Building habits',
    steps: [
      {
        state: 'locked',
        offset: 0,
        title: 'Habit loops',
        hook: 'Every habit has a trigger. Learn to spot yours.',
      },
      {
        state: 'locked',
        offset: 48,
        title: 'Stack your habits',
        hook: 'Tie a new habit to one you already have, and it sticks.',
      },
      {
        state: 'locked',
        offset: 72,
        title: 'Make it easy',
        hook: 'Cut the friction and watch your streak grow on its own.',
      },
      {
        state: 'locked',
        offset: 48,
        title: 'Reward yourself',
        hook: 'A little treat at the right moment goes a long way.',
      },
      {
        state: 'locked',
        offset: 0,
        title: 'Habit check-in',
        hook: 'Which habits stuck? Find out and plan your next step.',
      },
    ],
  },
];

/** Smooth SVG path through the given points, bending halfway between each pair. */
function linePath(points: readonly (readonly [number, number])[]): string {
  if (points.length < 2) {
    return '';
  }
  const [[startX, startY], ...rest] = points;
  let path = `M${startX} ${startY}`;
  let [prevX, prevY] = points[0];
  for (const [x, y] of rest) {
    const midY = (prevY + y) / 2;
    path += ` C${prevX} ${midY} ${x} ${midY} ${x} ${y}`;
    [prevX, prevY] = [x, y];
  }
  return path;
}

/** Lays a unit's steps out in rows and draws the dotted line through them. */
function placeUnit(unit: Unit): PlacedUnit {
  let top = 0;
  const steps = unit.steps.map((step, index) => {
    const placed: PlacedStep = {
      ...step,
      id: `${unit.number}-${index + 1}`,
      height: ROW_HEIGHT,
      centerY: top + ROW_HEIGHT / 2,
    };
    top += placed.height;
    return placed;
  });

  const points = steps.map((step) => [PATH_WIDTH / 2 + step.offset, step.centerY] as const);
  const bend = unit.steps.reduce((sum, step) => sum + step.offset, 0);

  const placedUnit: PlacedUnit = {
    ...unit,
    steps,
    height: top,
    line: linePath(points),
    ornamentSide: bend < 0 ? 'right' : 'left',
  };
  return placedUnit;
}

/**
 * Home screen: a stats bar, then a winding path of steps grouped in units and linked by a dotted line,
 * over gold ornaments, with the tab bar at the bottom. Can be shown with a step's modal open, with its title and hook;
 * on a locked step, the modal adds a padlock, says how to unlock it and has a greyed-out Locked button.
 */
@Component({
  imports: [Ornament, TabBar],
  selector: 'app-home',
  host: {
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './home.html',
})
export class Home {
  protected readonly pathWidth = PATH_WIDTH;
  protected readonly stepClasses = STEP_CLASSES;
  protected readonly units = UNITS.map(placeUnit);

  /** Id of the step whose modal is drawn open, or `null` for none. */
  readonly openStepId = input<string | null>(null);

  /** The step whose modal is drawn open, or `null` for none. */
  protected readonly openStep = computed(() => {
    const id = this.openStepId();
    const steps = this.units.flatMap((unit) => unit.steps);
    return steps.find((step) => step.id === id) ?? null;
  });
}
