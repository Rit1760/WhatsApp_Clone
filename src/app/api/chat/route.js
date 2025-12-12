// import OpenAI from "openai";

// export async function POST(req) {
//   const { message } = await req.json();

//   const client = new OpenAI({
//     apiKey: process.env.OPENAI_API_KEY,
//   });

//   const res = await client.chat.completions.create({
//     model: "gpt-4o-mini",
//     messages: [
//       { role: "user", content: message }
//     ],
//   });

//   return Response.json({ reply: res.choices[0].message.content });
// }


import OpenAI from "openai";
import { db } from "@/lib/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export async function POST(req) {
  const { message } = await req.json();

  await addDoc(collection(db, "messages"), {
    sender: "user",
    text: message,
    time: serverTimestamp()
  });

  const ai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

  const res = await ai.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: message }]
  });

  const reply = res.choices[0].message.content;

  await addDoc(collection(db, "messages"), {
    sender: "bot",
    text: reply,
    time: serverTimestamp()
  });

  return Response.json({ reply });
}