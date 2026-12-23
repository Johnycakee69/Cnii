import type { Lesson } from '../../types/curriculum';
import { BASICS_LESSONS } from './01-basics';
import { VARIABLES_TYPES_LESSONS } from './02-variables-types';
import { CONTROL_FLOW_LESSONS } from './03-control-flow';
import { ARRAYS_STRINGS_IO_LESSONS } from './04-arrays-strings-io';
import { MEMORY_POINTERS_LESSONS } from './05-memory-pointers';
import { POINTERS_DEEP_LESSONS } from './05b-pointers-deep';
import { FUNCTIONS_CORE_LESSONS } from './06-functions-core';
import { FUNCTIONS_ADVANCED_LESSONS } from './07-functions-advanced';

export const CURRICULUM: Lesson[] = [
  ...BASICS_LESSONS,
  ...VARIABLES_TYPES_LESSONS,
  ...CONTROL_FLOW_LESSONS,
  ...ARRAYS_STRINGS_IO_LESSONS,
  ...MEMORY_POINTERS_LESSONS,
  ...POINTERS_DEEP_LESSONS,
  ...FUNCTIONS_CORE_LESSONS,
  ...FUNCTIONS_ADVANCED_LESSONS,
];
