import { execFile, spawn } from 'node:child_process';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { performance } from 'node:perf_hooks';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);

const COMPILE_TIMEOUT_MS = 8000;
const RUN_TIMEOUT_MS = 3000;
const MAX_OUTPUT_BYTES = 256 * 1024;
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

export async function checkGccHealth(): Promise<HealthResult> {
  try {
    const { stdout } = await execFileAsync('gcc', ['--version'], {
      timeout: 3000,
    });
    const firstLine = stdout.split('\n')[0]?.trim() || 'gcc available';
    return {
      ok: true,
      gccAvailable: true,
      gccVersion: firstLine,
    };
  } catch (err) {
    return {
      ok: true,
      gccAvailable: false,
      gccVersion: null,
      message:
        err instanceof Error
          ? err.message
          : 'GCC compiler was not found on PATH.',
    };
  }
}

export function normalizeOutput(text: string): string {
  return text
    .replace(/\r\n/g, '\n')
    .split('\n')
    .map((line) => line.trimEnd())
    .join('\n')
    .trim();
}

function cleanTempPaths(stderr: string, tempDir: string): string {
  const escaped = tempDir.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return stderr.replace(new RegExp(`${escaped}/`, 'g'), '');
}

interface CompileOutput {
  success: boolean;
  stderr: string;
  binPath: string;
}

async function compileCode(code: string, tempDir: string): Promise<CompileOutput> {
  const sourcePath = path.join(tempDir, 'main.c');
  const binPath = path.join(tempDir, 'main');
  await fs.writeFile(sourcePath, code, 'utf8');

  return new Promise<CompileOutput>((resolve) => {
    const proc = spawn(
      'gcc',
      ['-std=c11', '-Wall', '-Wextra', sourcePath, '-o', binPath, '-lm'],
      { cwd: tempDir }
    );

    let stderr = '';
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      proc.kill('SIGKILL');
    }, COMPILE_TIMEOUT_MS);

    proc.stderr.on('data', (chunk: Buffer) => {
      if (stderr.length < MAX_OUTPUT_BYTES) {
        stderr += chunk.toString('utf8');
      }
    });

    proc.on('error', (err) => {
      clearTimeout(timer);
      resolve({
        success: false,
        stderr: `Failed to invoke gcc: ${err.message}`,
        binPath,
      });
    });

    proc.on('close', (exitCode) => {
      clearTimeout(timer);
      if (timedOut) {
        resolve({
          success: false,
          stderr: 'Compilation timed out after 8 seconds.',
          binPath,
        });
        return;
      }
      resolve({
        success: exitCode === 0,
        stderr: cleanTempPaths(stderr, tempDir).trim(),
        binPath,
      });
    });
  });
}

interface ExecBinaryResult {
  stdout: string;
  stderr: string;
  exitCode: number | null;
  signal: string | null;
  timedOut: boolean;
  outputTruncated: boolean;
  executionTimeMs: number;
}

function runBinary(
  binPath: string,
  cwd: string,
  stdinData: string,
  timeoutMs = RUN_TIMEOUT_MS
): Promise<ExecBinaryResult> {
  return new Promise<ExecBinaryResult>((resolve) => {
    const start = performance.now();
    const proc = spawn(binPath, [], { cwd });

    let stdout = '';
    let stderr = '';
    let stdoutBytes = 0;
    let stderrBytes = 0;
    let outputTruncated = false;
    let timedOut = false;
    let killedForOutput = false;

    const timer = setTimeout(() => {
      timedOut = true;
      proc.kill('SIGKILL');
    }, timeoutMs);

    proc.stdout.on('data', (chunk: Buffer) => {
      if (stdoutBytes + chunk.length <= MAX_OUTPUT_BYTES) {
        stdout += chunk.toString('utf8');
        stdoutBytes += chunk.length;
      } else {
        const remaining = MAX_OUTPUT_BYTES - stdoutBytes;
        if (remaining > 0) {
          stdout += chunk.subarray(0, remaining).toString('utf8');
          stdoutBytes = MAX_OUTPUT_BYTES;
        }
        outputTruncated = true;
        if (!killedForOutput) {
          killedForOutput = true;
          proc.kill('SIGKILL');
        }
      }
    });

    proc.stderr.on('data', (chunk: Buffer) => {
      if (stderrBytes + chunk.length <= MAX_OUTPUT_BYTES) {
        stderr += chunk.toString('utf8');
        stderrBytes += chunk.length;
      } else {
        outputTruncated = true;
      }
    });

    proc.stdin.on('error', () => {
      // Program may exit before reading all stdin; ignore EPIPE.
    });

    if (stdinData.length > 0) {
      proc.stdin.write(stdinData);
    }
    proc.stdin.end();

    proc.on('error', (err) => {
      clearTimeout(timer);
      resolve({
        stdout,
        stderr: err.message,
        exitCode: null,
        signal: null,
        timedOut: false,
        outputTruncated,
        executionTimeMs: Math.round(performance.now() - start),
      });
    });

    proc.on('close', (exitCode, signal) => {
      clearTimeout(timer);
      resolve({
        stdout,
        stderr: stderr.trim(),
        exitCode,
        signal,
        timedOut,
        outputTruncated,
        executionTimeMs: Math.round(performance.now() - start),
      });
    });
  });
}

export async function compileAndRun(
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

  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'c-bridge-'));
  try {
    const compiled = await compileCode(code, tempDir);
    if (!compiled.success) {
      return {
        compiled: false,
        compileStderr: compiled.stderr,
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

    const exec = await runBinary(compiled.binPath, tempDir, stdin);
    return {
      compiled: true,
      compileStderr: '',
      compileWarnings: compiled.stderr,
      stdout: exec.stdout,
      stderr: exec.stderr,
      exitCode: exec.exitCode,
      signal: exec.signal,
      timedOut: exec.timedOut,
      outputTruncated: exec.outputTruncated,
      executionTimeMs: exec.executionTimeMs,
    };
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
}

export async function compileAndGrade(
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

  const tempDir = await fs.mkdtemp(path.join(os.tmpdir(), 'c-bridge-'));
  try {
    const compiled = await compileCode(code, tempDir);
    if (!compiled.success) {
      return {
        compiled: false,
        compileStderr: compiled.stderr,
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
        // Ignore malformed check pattern defensively
      }
    }

    const results: GradeTestCaseResult[] = [];
    let passedCount = 0;

    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const exec = await runBinary(compiled.binPath, tempDir, tc.stdin ?? '');
      const expectedNorm = normalizeOutput(tc.expectedStdout ?? '');
      const actualNorm = normalizeOutput(exec.stdout);
      const passed =
        !exec.timedOut &&
        !exec.outputTruncated &&
        exec.exitCode === 0 &&
        actualNorm === expectedNorm;

      if (passed) {
        passedCount++;
      }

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

    const allPassed =
      passedCount === testCases.length && sourceCheckFailures.length === 0;

    return {
      compiled: true,
      compileStderr: '',
      compileWarnings: compiled.stderr,
      passed: allPassed,
      passedCount,
      totalCount: testCases.length,
      sourceCheckFailures,
      results,
    };
  } finally {
    await fs.rm(tempDir, { recursive: true, force: true });
  }
}
