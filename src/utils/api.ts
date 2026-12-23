import type { SourceCheck, TestCase } from '../types/curriculum';

export interface HealthResponse {
  ok: boolean;
  gccAvailable: boolean;
  gccVersion: string | null;
  message?: string;
}

export interface RunResponse {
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

export interface GradeTestResult {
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

export interface GradeResponse {
  compiled: boolean;
  compileStderr: string;
  compileWarnings: string;
  passed: boolean;
  passedCount: number;
  totalCount: number;
  sourceCheckFailures: string[];
  results: GradeTestResult[];
}

export async function fetchHealth(): Promise<HealthResponse> {
  try {
    const res = await fetch('/api/health');
    if (!res.ok) {
      return {
        ok: false,
        gccAvailable: false,
        gccVersion: null,
        message: 'Compiler server responded with an error.',
      };
    }
    return (await res.json()) as HealthResponse;
  } catch {
    return {
      ok: false,
      gccAvailable: false,
      gccVersion: null,
      message:
        'Could not reach local C compiler backend (port 3001). Run `npm run dev` to start both servers.',
    };
  }
}

export async function runCCode(code: string, stdin = ''): Promise<RunResponse> {
  const res = await fetch('/api/run', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, stdin }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Failed to run C code.');
  }
  return (await res.json()) as RunResponse;
}

export async function gradeCCode(
  code: string,
  testCases: TestCase[],
  sourceChecks?: SourceCheck[]
): Promise<GradeResponse> {
  const res = await fetch('/api/grade', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ code, testCases, sourceChecks }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(text || 'Failed to grade C code.');
  }
  return (await res.json()) as GradeResponse;
}
