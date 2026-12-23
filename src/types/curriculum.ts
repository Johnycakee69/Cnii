export type SectionId = 'c-tutorial' | 'c-pointers' | 'c-functions';

export type LessonKind = 'home' | 'standard' | 'challenge';

export type VisualizerType =
  | 'arrays'
  | 'strings'
  | 'memory-address'
  | 'pointers'
  | 'pointers-arrays'
  | 'pointers-strings'
  | 'pointers-functions'
  | 'pass-by-reference'
  | 'recursion';

export interface ExplanationTable {
  headers: string[];
  rows: string[][];
}

export type CalloutVariant = 'important' | 'remember' | 'warning' | 'note';

export interface ExplanationCallout {
  variant: CalloutVariant;
  title?: string;
  text: string;
}

export interface ExplanationSyntax {
  label?: string;
  code: string;
  notes?: string[];
}

export interface ExplanationBlock {
  heading: string;
  paragraphs?: string[];
  syntax?: ExplanationSyntax;
  bullets?: string[];
  table?: ExplanationTable;
  tip?: string;
  callout?: ExplanationCallout;
  codeSnippet?: {
    label?: string;
    code: string;
  };
}

export interface PseudocodeBridgePair {
  label?: string;
  pseudocode: string;
  cCode: string;
  note?: string;
}

export interface PseudocodeBridge {
  intro?: string;
  pairs: PseudocodeBridgePair[];
}

export interface TryItExample {
  id: string;
  title: string;
  description?: string;
  code: string;
  defaultStdin?: string;
  expectedOutput?: string;
}

export interface CompilerErrorCallout {
  title: string;
  buggyCode: string;
  compilerError: string;
  fixExplanation: string;
  fixedCode: string;
}

export type QuestionKind = 'trace-output' | 'spot-bug' | 'fill-blank';

export interface QuizQuestion {
  id: string;
  kind: QuestionKind;
  inputMode: 'mcq' | 'text';
  prompt: string;
  code?: string;
  options?: string[];
  correctIndex?: number;
  acceptedAnswers?: string[];
  placeholder?: string;
  explanation: string;
}

export type ProblemCategory =
  | 'pseudocode-to-c'
  | 'fix-or-complete'
  | 'from-scratch'
  | 'warmup';

export interface TestCase {
  stdin: string;
  expectedStdout: string;
  hidden?: boolean;
  description?: string;
}

export interface SourceCheck {
  pattern: string;
  flags?: string;
  message: string;
  mustMatch?: boolean;
}

export interface CodingProblem {
  id: string;
  title: string;
  category: ProblemCategory;
  difficulty: 'Easy' | 'Medium' | 'Challenge';
  statement: string;
  pseudocode?: string;
  constraints: string[];
  sampleInput: string;
  sampleOutput: string;
  starterCode: string;
  referenceSolution: string;
  hints: [string, string, string];
  testCases: TestCase[];
  sourceChecks?: SourceCheck[];
}

export interface Lesson {
  id: string;
  section: SectionId;
  group?: string;
  title: string;
  shortTitle?: string;
  subtitle: string;
  kind: LessonKind;
  keywords: string[];
  explanations: ExplanationBlock[];
  pseudocodeBridge?: PseudocodeBridge;
  examples: TryItExample[];
  errorCallout?: CompilerErrorCallout;
  visualizer?: VisualizerType;
  questions: QuizQuestion[];
  problems: CodingProblem[];
}

export type MasteryStatus = 'not-started' | 'in-progress' | 'mastered';

export interface QuizAnswerState {
  answer: string | number;
  correct: boolean;
}

export interface ProblemProgressState {
  passed: boolean;
  passedAt?: string;
  attempts: number;
}

export interface LessonProgress {
  read: boolean;
  bookmarked: boolean;
  note: string;
  quizAnswers: Record<string, QuizAnswerState>;
  solvedProblems: Record<string, ProblemProgressState>;
}

export interface StreakState {
  current: number;
  longest: number;
  lastActiveDate: string | null;
}

export interface ProgressState {
  version: 1;
  lastLessonId: string;
  theme: 'light' | 'dark';
  streak: StreakState;
  lessons: Record<string, LessonProgress>;
  drafts: Record<string, string>;
}
