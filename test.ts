import "dotenv/config";
import axios from "axios";

const LONGCAT_API_KEY = process.env.LONGCAT_API_KEY;

if (!LONGCAT_API_KEY) {
  console.error("⚠️ LONGCAT_API_KEY غير موجود في ملف .env");
  process.exit(1);
}

export async function callLongcat(text: string): Promise<string> {
  try {
    const response = await axios.post(
      "https://api.longcat.chat/openai/v1/chat/completions",
      {
        model: "LongCat-Flash-Chat",
        messages: [
          {
            role: "system",
            content: `
You are a professional summarization assistant.
Summarize the given text clearly and accurately.
Focus on key points only.
Avoid repeating the original text.
Write the summary in English.
`,
          },
          {
            role: "user",
            content: `Summarize this text:\n\n${text}`,
          },
        ],
        temperature: 0.3,
        max_tokens: 850,
      },
      {
        headers: {
          Authorization: `Bearer ${LONGCAT_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    return response.data.choices[0].message.content;
  } catch (error: any) {
    console.error("❌ Error calling LongCat API:");
    console.error(error.response?.data || error.message);
    return "Error";
  }
}
