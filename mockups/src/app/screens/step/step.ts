import { Component, computed, input } from '@angular/core';

/** Title of the step being played: the current step on `home`. */
const TITLE = 'Your first win';
/** Number of the question shown, from 1. */
const CURRENT = 2;
/** Number of questions in the step. */
const TOTAL = 5;

/**
 * What the second card holds: the step's text, a multiple choice question, a chronology to put in order,
 * or the lesson that always ends the step.
 */
type StepContent = 'text' | 'question' | 'chronology' | 'lesson';

/** How the User's answer turned out: not checked yet, right, or wrong. */
type StepResult = 'pending' | 'success' | 'failure';

/** How a row is marked once the answer is checked: not marked, right (green) or wrong (red). */
type Mark = 'none' | 'right' | 'wrong';

/** A row of an ask card: its text, the badge before it, and how it is marked. */
interface Row {
  readonly text: string;
  readonly badge: string;
  readonly mark: Mark;
}

/** Multiple choice: the answers to pick from, lettered A to D. */
interface Question {
  readonly kind: 'question';
  readonly prompt: string;
  readonly choices: readonly string[];
  /** Index of the right choice. */
  readonly answer: number;
  /** Index of the wrong choice the User picks on the failure screen. */
  readonly wrongPick: number;
}

/** Chronology: moments to put in the order they happen, numbered 1 to 4 by position. */
interface Chronology {
  readonly kind: 'chronology';
  readonly prompt: string;
  /** The moments, shuffled, as first shown. */
  readonly moments: readonly string[];
  /** Indexes into `moments`, in the right order. */
  readonly order: readonly number[];
  /** Indexes into `moments`, in the wrong order the User sends on the failure screen. */
  readonly wrongOrder: readonly number[];
}

/** The lesson that ends every step: its title and its moral. */
interface Lesson {
  readonly title: string;
  readonly moral: string;
}

const LESSON: Lesson = {
  title: "Le piège de l'orgueil face à l'humilité",
  moral:
    "La véritable grandeur réside dans l'humilité et la capacité d'apprendre, tandis que l'orgueil et le sentiment de supériorité éloignent de la miséricorde et conduisent à l'égarement.",
};

const LETTERS = ['A', 'B', 'C', 'D'];

const QUESTION: Question = {
  kind: 'question',
  prompt: 'What makes a small win worth celebrating?',
  choices: [
    'It is big enough to impress others',
    'It moves you one step closer to your goal',
    'It happens without any effort',
    'It only counts if nobody helped',
  ],
  answer: 1,
  wrongPick: 0,
};

const CHRONOLOGY: Chronology = {
  kind: 'chronology',
  prompt: 'Put these moments of your first week in order.',
  moments: [
    'Look back on what worked',
    'Set your goal',
    'Find the reason you are here',
    'Get your first win',
  ],
  order: [2, 1, 3, 0],
  wrongOrder: [1, 2, 3, 0],
};

/** Rows of a multiple choice question: on success the right choice is green; on failure the pick is red too. */
function questionRows(question: Question, result: StepResult): Row[] {
  return question.choices.map((text, index) => {
    let mark: Mark = 'none';
    if (result !== 'pending' && index === question.answer) {
      mark = 'right';
    } else if (result === 'failure' && index === question.wrongPick) {
      mark = 'wrong';
    }
    const row: Row = { text, badge: LETTERS[index], mark };
    return row;
  });
}

/**
 * Rows of a chronology: shuffled while pending; in the right order and all green on success;
 * in the User's order on failure, each green where it is in its right place and red where it is not.
 */
function chronologyRows(chronology: Chronology, result: StepResult): Row[] {
  const sent = result === 'failure' ? chronology.wrongOrder : chronology.order;
  const shown = result === 'pending' ? chronology.moments.map((_, index) => index) : sent;
  return shown.map((momentIndex, position) => {
    let mark: Mark = 'none';
    if (result !== 'pending') {
      mark = chronology.order[position] === momentIndex ? 'right' : 'wrong';
    }
    const row: Row = {
      text: chronology.moments[momentIndex],
      badge: String(position + 1),
      mark,
    };
    return row;
  });
}

/** Classes of a row's button, by mark. */
const ROW_CLASSES: Record<Mark, string> = {
  none: 'border-cream-300 bg-white text-ink shadow-[0_2px_0_var(--color-cream-300)]',
  right:
    'border-forest-500 bg-forest-500/10 text-forest-800 shadow-[0_2px_0_var(--color-forest-500)]',
  wrong: 'border-red-400 bg-red-50 text-red-800 shadow-[0_2px_0_var(--color-red-400)]',
};

/** Classes of a row's badge, by mark. */
const BADGE_CLASSES: Record<Mark, string> = {
  none: 'bg-gold-200 text-forest-800',
  right: 'bg-forest-500 text-cream-50',
  wrong: 'bg-red-400 text-white',
};

/**
 * Step screen: shown once Start is pressed in a step's modal on `home`.
 * A card at the top holds the step's title and a progress bar with the question count.
 * A second card below it holds the step's content: text (lorem ipsum for now), a multiple choice question
 * with no choice picked, or a chronology to put in order, not yet sorted.
 * With text, a Continue button at the bottom goes on to the next step.
 * The lesson ends every step: with the progress bar full, the card holds the lesson's title and moral,
 * and a Finish button at the bottom goes back to home.
 * A question or chronology can be drawn once checked: on success, the right rows turn green and a sheet at the
 * bottom says well done; on failure, wrong rows turn red and the sheet says not quite.
 * Both sheets have a Continue button.
 * A cross at the top left of the top card quits the step; it can be drawn pressed, with a modal warning that
 * the step's progress will be lost, a Keep going button and a Quit link back to home.
 */
@Component({
  selector: 'app-step',
  host: {
    class:
      'relative flex h-full flex-col overflow-hidden bg-gradient-to-b from-forest-600 via-forest-700 to-forest-800',
  },
  templateUrl: './step.html',
})
export class Step {
  /** What the second card holds. */
  readonly content = input<StepContent>('text');
  /** How the answer turned out, for a question or chronology. */
  readonly result = input<StepResult>('pending');
  /** Whether the quit modal is drawn open, as after pressing the cross. */
  readonly quitting = input(false);

  protected readonly title = TITLE;
  protected readonly total = TOTAL;
  protected readonly lesson = LESSON;
  /** Number of the question shown; the lesson comes once every question is done. */
  protected readonly current = computed(() => (this.content() === 'lesson' ? TOTAL : CURRENT));
  protected readonly percent = computed(() => (this.current() / TOTAL) * 100);
  protected readonly rowClasses = ROW_CLASSES;
  protected readonly badgeClasses = BADGE_CLASSES;

  /** The question or chronology the second card asks, with its rows, or `null` for text or the lesson. */
  protected readonly ask = computed(() => {
    const content = this.content();
    const result = this.result();
    if (content === 'text' || content === 'lesson') {
      return null;
    }
    const source = content === 'question' ? QUESTION : CHRONOLOGY;
    const rows =
      source.kind === 'question' ? questionRows(source, result) : chronologyRows(source, result);
    const ask = { prompt: source.prompt, rows };
    return ask;
  });
}
