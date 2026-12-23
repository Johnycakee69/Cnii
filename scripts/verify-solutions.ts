import { CURRICULUM } from '../src/data/curriculum/index.ts';
import {
  compileAndGrade,
  compileAndRun,
  normalizeOutput,
} from '../server/compiler.ts';

async function main() {
  console.log('=== C-Bridge Curriculum & Solution Verifier ===\n');

  const tutorialCount = CURRICULUM.filter((l) => l.section === 'c-tutorial').length;
  const pointersCount = CURRICULUM.filter((l) => l.section === 'c-pointers').length;
  const functionsCount = CURRICULUM.filter((l) => l.section === 'c-functions').length;
  console.log(
    `Lessons found: ${CURRICULUM.length} total (${tutorialCount} C Tutorial, ${pointersCount} C Pointers, ${functionsCount} C Functions)`
  );

  let failures = 0;
  let totalProblems = 0;
  let totalQuestions = 0;
  let totalExamples = 0;
  let warningCount = 0;

  if (
    CURRICULUM.length !== 38 ||
    tutorialCount !== 23 ||
    pointersCount !== 5 ||
    functionsCount !== 10
  ) {
    console.error('FAIL: Curriculum counts do not match 38 (23 + 5 + 10)!');
    failures++;
  }

  const seenIds = new Set<string>();
  const expectedVisualizers: Record<string, string> = {
    'c-arrays': 'arrays',
    'c-strings': 'strings',
    'c-memory-address': 'memory-address',
    'c-pointers': 'pointers',
    'c-pointers-arrays': 'pointers-arrays',
    'c-pointers-strings': 'pointers-strings',
    'c-pointers-functions': 'pointers-functions',
    'c-pass-by-reference': 'pass-by-reference',
    'c-recursion': 'recursion',
  };

  for (const lesson of CURRICULUM) {
    if (seenIds.has(lesson.id)) {
      console.error(`FAIL: Duplicate lesson ID: ${lesson.id}`);
      failures++;
    }
    seenIds.add(lesson.id);

    if (expectedVisualizers[lesson.id] && lesson.visualizer !== expectedVisualizers[lesson.id]) {
      console.error(
        `FAIL: Missing/wrong visualizer on ${lesson.id} (expected ${expectedVisualizers[lesson.id]})`
      );
      failures++;
    }

    if (lesson.kind === 'standard') {
      if (lesson.explanations.length === 0) {
        console.error(`FAIL: ${lesson.id} has no explanations`);
        failures++;
      }
      if (!lesson.pseudocodeBridge || lesson.pseudocodeBridge.pairs.length === 0) {
        console.error(`FAIL: ${lesson.id} missing pseudocodeBridge`);
        failures++;
      }
      if (!lesson.errorCallout) {
        console.error(`FAIL: ${lesson.id} missing errorCallout`);
        failures++;
      }
      if (lesson.examples.length < 2) {
        console.error(`FAIL: ${lesson.id} has fewer than 2 Try-It examples`);
        failures++;
      }
      if (lesson.questions.length < 3 || lesson.questions.length > 5) {
        console.error(`FAIL: ${lesson.id} has ${lesson.questions.length} questions (expected 3-5)`);
        failures++;
      }
      if (lesson.problems.length < 2 || lesson.problems.length > 3) {
        console.error(`FAIL: ${lesson.id} has ${lesson.problems.length} problems (expected 2-3)`);
        failures++;
      }
    }

    // Verify all Try-It examples compile & run cleanly
    for (const ex of lesson.examples) {
      totalExamples++;
      const res = await compileAndRun(ex.code, ex.defaultStdin ?? '');
      if (!res.compiled || res.timedOut || res.exitCode !== 0) {
        console.error(
          `FAIL Example [${lesson.id} / ${ex.id}]: compiled=${res.compiled}, exit=${res.exitCode}, err=${res.compileStderr}`
        );
        failures++;
      } else if (
        ex.expectedOutput &&
        !ex.expectedOutput.includes('0x7ff...') &&
        normalizeOutput(res.stdout) !== normalizeOutput(ex.expectedOutput)
      ) {
        console.error(
          `FAIL Example output mismatch [${lesson.id} / ${ex.id}]:\n  expected: ${JSON.stringify(normalizeOutput(ex.expectedOutput))}\n  actual:   ${JSON.stringify(normalizeOutput(res.stdout))}`
        );
        failures++;
      }
      if (res.compileWarnings) {
        warningCount++;
        console.warn(`WARN Example [${lesson.id} / ${ex.id}]:\n${res.compileWarnings}`);
      }
    }

    // Verify quiz questions
    for (const q of lesson.questions) {
      totalQuestions++;
      if (seenIds.has(q.id)) {
        console.error(`FAIL: Duplicate question ID: ${q.id}`);
        failures++;
      }
      seenIds.add(q.id);
    }

    // Verify every coding problem's referenceSolution against all testCases & sourceChecks
    for (const prob of lesson.problems) {
      totalProblems++;
      if (seenIds.has(prob.id)) {
        console.error(`FAIL: Duplicate problem ID: ${prob.id}`);
        failures++;
      }
      seenIds.add(prob.id);

      const hasVisible = prob.testCases.some((tc) => !tc.hidden);
      const hasHidden = prob.testCases.some((tc) => tc.hidden);
      if (!hasVisible || !hasHidden) {
        console.error(
          `FAIL Problem [${lesson.id} / ${prob.id}]: must have both visible and hidden test cases`
        );
        failures++;
      }

      const grade = await compileAndGrade(
        prob.referenceSolution,
        prob.testCases,
        prob.sourceChecks ?? []
      );
      if (!grade.compiled || !grade.passed) {
        console.error(`FAIL Problem [${lesson.id} / ${prob.id}] (${prob.title}):`);
        if (!grade.compiled) {
          console.error('  Compile stderr:', grade.compileStderr);
        }
        if (grade.sourceCheckFailures.length > 0) {
          console.error('  Source checks failed:', grade.sourceCheckFailures);
        }
        for (const r of grade.results) {
          if (!r.passed) {
            console.error(
              `  Test #${r.index} failed: expected=${JSON.stringify(r.expectedStdout)} actual=${JSON.stringify(r.actualStdout)} timedOut=${r.timedOut} exit=${r.exitCode}`
            );
          }
        }
        failures++;
      }
      if (grade.compileWarnings) {
        warningCount++;
        console.warn(`WARN Problem [${lesson.id} / ${prob.id}]:\n${grade.compileWarnings}`);
      }
    }
  }

  console.log('\n=== Verification Summary ===');
  console.log(`Lessons:          ${CURRICULUM.length}`);
  console.log(`Try-It Examples:  ${totalExamples}`);
  console.log(`Quiz Questions:   ${totalQuestions}`);
  console.log(`Coding Problems:  ${totalProblems}`);
  console.log(`Compiler Warnings:${warningCount}`);
  console.log(`Failures:         ${failures}`);

  if (failures > 0) {
    process.exit(1);
  }
  console.log('\nALL CHECKS PASSED 100%!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
