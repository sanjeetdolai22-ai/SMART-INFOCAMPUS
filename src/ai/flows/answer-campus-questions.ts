'use server';

/**
 * @fileOverview This flow answers questions about the campus using an AI model.
 *
 * - answerCampusQuestion - A function that accepts a question and returns an AI-generated answer.
 * - AnswerCampusQuestionInput - The input type for the answerCampusQuestion function.
 * - AnswerCampusQuestionOutput - The return type for the answerCampusQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnswerCampusQuestionInputSchema = z.object({
  question: z.string().describe('The question about the campus.'),
  campusInformation: z.string().describe('Relevant campus resources, policies, and event information.'),
});
export type AnswerCampusQuestionInput = z.infer<typeof AnswerCampusQuestionInputSchema>;

const AnswerCampusQuestionOutputSchema = z.object({
  answer: z.string().describe('The AI-generated answer to the question.'),
});
export type AnswerCampusQuestionOutput = z.infer<typeof AnswerCampusQuestionOutputSchema>;

export async function answerCampusQuestion(input: AnswerCampusQuestionInput): Promise<AnswerCampusQuestionOutput> {
  return answerCampusQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'answerCampusQuestionPrompt',
  input: {schema: AnswerCampusQuestionInputSchema},
  output: {schema: AnswerCampusQuestionOutputSchema},
  prompt: `You are a helpful AI assistant providing information about the campus.
  Use the following campus information to answer the question.

  Campus Information: {{{campusInformation}}}

  Question: {{{question}}}
  Answer: `,
});

const answerCampusQuestionFlow = ai.defineFlow(
  {
    name: 'answerCampusQuestionFlow',
    inputSchema: AnswerCampusQuestionInputSchema,
    outputSchema: AnswerCampusQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
