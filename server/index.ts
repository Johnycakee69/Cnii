import cors from 'cors';
import express from 'express';
import {
  checkGccHealth,
  compileAndGrade,
  compileAndRun,
  type GradeTestCaseInput,
  type SourceCheckInput,
} from './compiler.ts';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

app.use(cors());
app.use(express.json({ limit: '512kb' }));

app.get('/api/health', async (_req, res) => {
  const result = await checkGccHealth();
  res.json(result);
});

app.post('/api/run', async (req, res) => {
  const { code, stdin } = req.body as { code?: unknown; stdin?: unknown };
  if (typeof code !== 'string') {
    res.status(400).json({ error: 'Field "code" must be a string.' });
    return;
  }
  const stdinStr = typeof stdin === 'string' ? stdin : '';
  try {
    const result = await compileAndRun(code, stdinStr);
    res.json(result);
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unexpected server error.',
    });
  }
});

app.post('/api/grade', async (req, res) => {
  const { code, testCases, sourceChecks } = req.body as {
    code?: unknown;
    testCases?: unknown;
    sourceChecks?: unknown;
  };
  if (typeof code !== 'string') {
    res.status(400).json({ error: 'Field "code" must be a string.' });
    return;
  }
  if (!Array.isArray(testCases) || testCases.length === 0) {
    res.status(400).json({ error: 'Field "testCases" must be a non-empty array.' });
    return;
  }
  try {
    const result = await compileAndGrade(
      code,
      testCases as GradeTestCaseInput[],
      Array.isArray(sourceChecks) ? (sourceChecks as SourceCheckInput[]) : []
    );
    res.json(result);
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unexpected server error.',
    });
  }
});

app.listen(PORT, () => {
  console.log(`[C-Bridge API] GCC compiler service running on http://localhost:${PORT}`);
});
