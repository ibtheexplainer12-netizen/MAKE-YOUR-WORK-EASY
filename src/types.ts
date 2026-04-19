/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface QuestionPaperData {
  institutionName: string;
  className: string;
  subject: string;
  chapter: string;
  questionCount: number;
  timeLimit: string;
  fullMarks: number;
  questions: CreativeQuestion[];
}

export interface CreativeQuestion {
  id: string;
  stimulus: string; // The base story/paragraph
  subQuestions: {
    a: string; // Knowledge (1)
    b: string; // Understanding (2)
    c: string; // Application (3)
    d: string; // Higher Order (4)
  };
  marks: number;
}

export type AppStep = 'FORM' | 'LOADING' | 'RESULT';
