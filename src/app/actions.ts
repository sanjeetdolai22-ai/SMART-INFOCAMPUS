"use server";

import { z } from "zod";

const problemReportSchema = z.object({
  category: z.string(),
  location: z.string(),
  description: z.string(),
  image: z.any().optional(),
});

export async function submitProblemReport(values: z.infer<typeof problemReportSchema>) {
  const validation = problemReportSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      message: "Invalid data provided.",
    };
  }

  console.log("New Problem Report Received:", validation.data);

  // Simulate processing time
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  return {
    success: true,
    message: "Report submitted successfully!",
  };
}
