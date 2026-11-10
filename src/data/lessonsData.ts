import { Lesson } from '../types';
import { ES_LESSONS } from './esLessonsData';
import { EST_LESSONS } from './estLessonsData';

export const LESSONS_DATA: Lesson[] = [
  ...ES_LESSONS,
  ...EST_LESSONS,
];
