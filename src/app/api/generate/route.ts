import { OpenAI } from "openai";
import { PLANNER_PROMPT, GENERATOR_PROMPT, EXPLAINER_PROMPT } from "@/lib/prompts";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
  baseURL: process.env.API_BASE_URL || "https://api.bytez.com/v1",
});

const DEFAULT_MODEL = process.env.API_MODEL || "meta-llama/Meta-Llama-3.1-8B-Instruct";

export async function POST(req: Request) {
  try {
    const { prompt, currentCode } = await req.json();

    // 0. Safety: Basic Prompt Injection Protection
    const INJECTION_CHECK = /ignore\s+previous|system\s+override|as\s+admin|you\s+are\s+now|disregard\s+rules/i;
    if (INJECTION_CHECK.test(prompt)) {
      return new Response(JSON.stringify({
        error: "Safety Alert: Potential prompt injection detected. Please rephrase your request."
      }), { status: 400 });
    }

    // 1. Planner Step
    const plannerResponse = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: [
        { role: "system", content: PLANNER_PROMPT },
        { role: "user", content: `User Intent: ${prompt}\nCurrent Code: ${currentCode || "None"}` },
      ],
      temperature: 0.1, // Lower temperature for more deterministic JSON
    });

    const rawPlan = plannerResponse.choices[0].message.content || "{}";

    // Improved JSON Extraction
    let jsonToParse = rawPlan;
    const jsonBlockMatch = rawPlan.match(/```json\s*([\s\S]*?)\s*```/);
    if (jsonBlockMatch) {
      jsonToParse = jsonBlockMatch[1];
    } else {
      const curlyMatch = rawPlan.match(/\{[\s\S]*\}/);
      if (curlyMatch) {
        jsonToParse = curlyMatch[0];
      }
    }

    let plan = {};
    try {
      plan = JSON.parse(jsonToParse.trim());
    } catch (e) {
      console.warn("Planner JSON Parse Error, attempting basic cleanup...", e);
      // Fallback: try to strip comments or trailing commas if necessary
      // But for now, we'll just try to parse the rawPlan if it's already a clean object
      try {
        plan = JSON.parse(rawPlan.trim());
      } catch (inner) {
        plan = { layout: "error", components: [], logic: "Failed to parse plan" };
      }
    }

    // 2. Generator Step
    const generatorResponse = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: [
        { role: "system", content: GENERATOR_PROMPT },
        { role: "user", content: `Plan: ${JSON.stringify(plan)}\nCurrent Code: ${currentCode || ""}` },
      ],
    });

    const rawCode = generatorResponse.choices[0].message.content || "";
    const codeMatch = rawCode.match(/```(?:tsx|jsx|javascript|typescript|js|ts)?\s*([\s\S]*?)```/);
    const code = codeMatch ? codeMatch[1].trim() : rawCode.trim();

    // 3. Explainer Step
    const explainerResponse = await openai.chat.completions.create({
      model: DEFAULT_MODEL,
      messages: [
        { role: "system", content: EXPLAINER_PROMPT },
        { role: "user", content: `Plan: ${JSON.stringify(plan)}\nGenerated Code: ${code}` },
      ],
    });

    const explanation = explainerResponse.choices[0].message.content;

    return new Response(JSON.stringify({ code, explanation, plan }), {
      headers: { "Content-Type": "application/json" },
    });
  } catch (error: any) {
    console.error("Agent Error:", error);

    return new Response(JSON.stringify({
      error: "API Error: " + (error.message || "Unable to fulfill request"),
      details: error.response?.data || error
    }), {
      status: error.status || 500,
    });
  }
}
