import {
  parseJsonBody,
  remoteCompileAndGrade,
  type ApiRequest,
  type ApiResponse,
  type GradeTestCaseInput,
  type SourceCheckInput,
} from './_remoteCompiler.js';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed.' });
    return;
  }

  const body = parseJsonBody(req.body);
  const { code, testCases, sourceChecks } = body;
  if (typeof code !== 'string') {
    res.status(400).json({ error: 'Field "code" must be a string.' });
    return;
  }
  if (!Array.isArray(testCases) || testCases.length === 0) {
    res.status(400).json({ error: 'Field "testCases" must be a non-empty array.' });
    return;
  }

  try {
    const result = await remoteCompileAndGrade(
      code,
      testCases as GradeTestCaseInput[],
      Array.isArray(sourceChecks) ? (sourceChecks as SourceCheckInput[]) : []
    );
    res.status(200).json(result);
  } catch (err) {
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Unexpected grading error.',
    });
  }
}
