
import OpenAI from "openai";
import dotenv from "dotenv";

dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function chatCompletion(inputParam: string) {

  if (process.env.NODE_ENV === "development") {
    return "Paf le père de Toto a 3 enfants. Riri, Fifi et...";
  }

  const response = await client.chat.completions.create({
    model: "gpt-4",
    messages: [{ role: "user", content: inputParam }],
  });

  const aiMessage = response.choices[0].message.content;
  console.log(aiMessage);

  return aiMessage;
}

export default chatCompletion