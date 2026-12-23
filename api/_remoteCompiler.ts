const GODBOLT_URL = 'https://godbolt.org/api/compiler/cg141/compile';
const MAX_CODE_BYTES = 200 * 1024;

export interface HealthResult {
  ok: boolean;
  gccAvailable: boolean;
  gccVersion: string | null;
  message?: string;
}

export interface RunResult {
  compiled: boolean;
  compileStderr: string;
  compileWarnings: string;
  stdout: string;
  stderr: string;
  exitCode: number | null;
  signal: string | null;
  timedOut: boolean;
  outputTruncated: boolean;
  executionTimeMs: number;
}

export interface GradeTestCaseInput {
  id?: string;
  stdin: string;
  expectedStdout: string;
  hidden?: boolean;
  description?: string;
}

export interface SourceCheckInput {
  pattern: string;
  flags?: string;
  message: string;
  mustMatch?: boolean;
}

export interface GradeTestCaseResult {
  index: number;
  id?: string;
  description?: string;
  hidden: boolean;
  passed: boolean;
  timedOut: boolean;
  exitCode: number | null;
  executionTimeMs: number;
  stdin?: string;
  expectedStdout?: string;
  actualStdout?: string;
  stderr?: string;
}

export interface GradeResult {
  compiled: boolean;
  compileStderr: string;
  compileWarnings: string;
  passed: boolean;
  passedCount: number;
  totalCount: number;
  sourceCheckFailures: string[];
  results: GradeTestCaseResult[];
}

interface GodboltLine {
  text: string;
}

interface GodboltResponse {
  code?: number;
  timedOut?: boolean;
  truncated?: boolean;
  didExecute?: boolean;
  execTime?: number;
  stdout?: GodboltLine[];
  stderr?: GodboltLine[];
  buildResult?: {
    code?: number;
    timedOut?: boolean;
    stdout?: GodboltLine[];
    stderr?: GodboltLine[];
  };
}

function stripAnsi(str: string): string {
  // eslint-disable-next-line no-control-regex
  return str.replace(/\x1b\[[0-9;?]*[A-Za-z]/g, '');
}

function joinLines(lines?: GodboltLine[], normalizeSource = false): string {
  if (!Array.isArray(lines) || lines.length === 0) return '';
  let text = lines.map((l) => stripAnsi(l.text ?? '')).join('\n');
  if (normalizeSource) {
    text = text.replace(/<source>|\/app\/example\.c/g, 'main.c');
  }
  return text;
}

export function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

export async function checkRemoteHealth(): Promise<HealthResult> {
  try {
    const res = await fetch('https://godbolt.org/api/compiler/cg141', {
      method: 'HEAD',
      signal: AbortSignal.timeout(5000),
    });
    if (res.ok || res.status === 405) {
      return {
        ok: true,
        gccAvailable: true,
        gccVersion: 'GCC 14.1.0 (Cloud C11 Runner)',
      };
    }
    return {
      ok: true,
      gccAvailable: true,
      gccVersion: 'GCC 14.1.0 (Cloud C11 Runner)',
    };
  } catch (err) {
    return {
      ok: true,
      gccAvailable: false,
      gccVersion: null,
      message:
        err instanceof Error
          ? `Cloud GCC runner unreachable: ${err.message}`
          : 'Cloud GCC runner unreachable.',
    };
  }
}

export async function remoteCompileAndRun(
  code: string,
  stdin = ''
): Promise<RunResult> {
  if (Buffer.byteLength(code, 'utf8') > MAX_CODE_BYTES) {
    return {
      compiled: false,
      compileStderr: 'Code exceeds maximum allowed size (200 KB).',
      compileWarnings: '',
      stdout: '',
      stderr: '',
      exitCode: null,
      signal: null,
      timedOut: false,
      outputTruncated: false,
      executionTimeMs: 0,
    };
  }

  const start = Date.now();
  const res = await fetch(GODBOLT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      source: code,
      options: {
        userArguments: '-std=c11 -Wall -Wextra -fno-diagnostics-color -lm',
        compilerOptions: {
          executorRequest: true,
        },
        executeParameters: {
          args: [],
          stdin,
        },
      },
    }),
    signal: AbortSignal.timeout(15000),
  });

  if (!res.ok) {
    throw new Error(`Remote compiler returned HTTP ${res.status}.`);
  }

  const data = (await res.json()) as GodboltResponse;
  const buildCode = data.buildResult?.code ?? (data.didExecute ? 0 : 1);
  const buildStderr = joinLines(data.buildResult?.stderr, true).trim();

  if (!data.didExecute && buildCode !== 0) {
    return {
      compiled: false,
      compileStderr: buildStderr || 'Compilation failed.',
      compileWarnings: '',
      stdout: '',
      stderr: '',
      exitCode: null,
      signal: null,
      timedOut: Boolean(data.buildResult?.timedOut),
      outputTruncated: false,
      executionTimeMs: 0,
    };
  }

  const stdoutText = joinLines(data.stdout, false);
  const stderrText = joinLines(data.stderr, false).trim();
  const timedOut = Boolean(data.timedOut);

  return {
    compiled: true,
    compileStderr: '',
    compileWarnings: buildStderr,
    stdout: stdoutText.length > 0 ? `${stdoutText}\n` : '',
    stderr: stderrText,
    exitCode: typeof data.code === 'number' ? data.code : null,
    signal: timedOut ? 'SIGKILL' : null,
    timedOut,
    outputTruncated: Boolean(data.truncated),
    executionTimeMs:
      typeof data.execTime === 'number' ? Math.round(data.execTime) : Date.now() - start,
  };
}

export async function remoteCompileAndGrade(
  code: string,
  testCases: GradeTestCaseInput[],
  sourceChecks: SourceCheckInput[] = []
): Promise<GradeResult> {
  if (Buffer.byteLength(code, 'utf8') > MAX_CODE_BYTES) {
    return {
      compiled: false,
      compileStderr: 'Code exceeds maximum allowed size (200 KB).',
      compileWarnings: '',
      passed: false,
      passedCount: 0,
      totalCount: testCases.length,
      sourceCheckFailures: [],
      results: [],
    };
  }

  // Run first test case first so compile errors fail fast in 1 request
  const firstRun = await remoteCompileAndRun(code, testCases[0]?.stdin ?? '');
  if (!firstRun.compiled) {
    return {
      compiled: false,
      compileStderr: firstRun.compileStderr,
      compileWarnings: '',
      passed: false,
      passedCount: 0,
      totalCount: testCases.length,
      sourceCheckFailures: [],
      results: [],
    };
  }

  const sourceCheckFailures: string[] = [];
  for (const check of sourceChecks) {
    try {
      const regex = new RegExp(check.pattern, check.flags ?? '');
      const matches = regex.test(code);
      const shouldMatch = check.mustMatch !== false;
      if (matches !== shouldMatch) {
        sourceCheckFailures.push(check.message);
      }
    } catch {
      // Ignore malformed pattern defensively
    }
  }

  const restRuns = await Promise.all(
    testCases.slice(1).map((tc) => remoteCompileAndRun(code, tc.stdin ?? ''))
  );
  const allRuns = [firstRun, ...restRuns];

  const results: GradeTestCaseResult[] = [];
  let passedCount = 0;

  for (let i = 0; i < testCases.length; i++) {
    const tc = testCases[i];
    const exec = allRuns[i];
    const expectedNorm = normalizeOutput(tc.expectedStdout ?? '');
    const actualNorm = normalizeOutput(exec.stdout);
    const passed =
      !exec.timedOut &&
      !exec.outputTruncated &&
      exec.exitCode === 0 &&
      actualNorm === expectedNorm;

    if (passed) passedCount++;

    if (tc.hidden) {
      results.push({
        index: i + 1,
        id: tc.id,
        description: tc.description || `Hidden Test #${i + 1}`,
        hidden: true,
        passed,
        timedOut: exec.timedOut,
        exitCode: exec.exitCode,
        executionTimeMs: exec.executionTimeMs,
      });
    } else {
      results.push({
        index: i + 1,
        id: tc.id,
        description: tc.description || `Test #${i + 1}`,
        hidden: false,
        passed,
        timedOut: exec.timedOut,
        exitCode: exec.exitCode,
        executionTimeMs: exec.executionTimeMs,
        stdin: tc.stdin ?? '',
        expectedStdout: tc.expectedStdout ?? '',
        actualStdout: exec.stdout,
        stderr: exec.stderr,
      });
    }
  }

  return {
    compiled: true,
    compileStderr: '',
    compileWarnings: firstRun.compileWarnings,
    passed: passedCount === testCases.length && sourceCheckFailures.length === 0,
    passedCount,
    totalCount: testCases.length,
    sourceCheckFailures,
    results,
  };
}

export interface ApiRequest {
  method?: string;
  body?: unknown;
}

export interface ApiResponse {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => ApiResponse;
  json: (data: unknown) => void;
  end: () => void;
}

export function parseJsonBody(body: unknown): Record<string, unknown> {
  if (!body) return {};
  if (typeof body === 'string') {
    try {
      return JSON.parse(body) as Record<string, unknown>;
    } catch {
      return {};
    }
  }
  if (typeof body === 'object') {
    return body as Record<string, unknown>;
  }
  return {};
}
