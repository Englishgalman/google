'use server'

import { generatePredictiveInsights, type PredictiveInsightsInput } from "@/ai/flows/predictive-insights";

export async function getPredictiveInsights(input: PredictiveInsightsInput) {
    return await generatePredictiveInsights(input);
}
