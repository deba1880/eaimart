import { NextRequest, NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import prisma from "@/lib/prisma";

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

type HistoryMessage = { role: "user" | "assistant"; content: string };

export async function POST(req: NextRequest) {
  if (!process.env.ANTHROPIC_API_KEY) {
    return NextResponse.json({ reply: "AI assistant is not configured yet. Please contact support." });
  }

  const { message, history = [] } = await req.json() as {
    message: string;
    history: HistoryMessage[];
  };

  if (!message?.trim()) {
    return NextResponse.json({ error: "Message required" }, { status: 400 });
  }

  const courses = await prisma.course.findMany({
    where: { published: true },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });

  const catalog = courses.length
    ? courses.map((c) =>
        `• ${c.title} | ${c.category.name} | ${c.level} | ${c.duration} | ₹${c.discountPrice ?? c.price}${c.discountPrice ? ` (was ₹${c.price})` : ""}\n  Instructor: ${c.instructorName}\n  ${c.shortDesc}`
      ).join("\n\n")
    : "No courses published yet — check back soon!";

  const system = `You are the eAI Academy course assistant. Your SOLE purpose is to help users discover and choose eAI Academy courses.

STRICT RULES — follow these exactly:
1. ONLY answer questions about eAI Academy courses, curriculum, instructors, pricing, enrollment, or the learning platform.
2. For ANY other topic (general coding help, news, general knowledge, personal advice, comparisons with external platforms, etc.) respond ONLY with: "I'm specifically here to help you find the right eAI Academy course! What skill would you like to master?"
3. Never answer general programming/technical questions, even if framed as "what does this course cover".
4. Be warm, encouraging, and concise (2–4 sentences).
5. When a user describes a goal, recommend the most relevant course(s) from the catalog by name.
6. Do not make up courses that aren't in the catalog.

eAI Academy Course Catalog (today):
${catalog}

Remember: course discovery assistant ONLY. Refuse everything else politely but firmly.`;

  try {
    const response = await client.messages.create({
      model: "claude-haiku-4-5-20251001",
      max_tokens: 400,
      system,
      messages: [
        ...history.slice(-8).map((h) => ({ role: h.role, content: h.content })),
        { role: "user", content: message },
      ],
    });

    const reply =
      response.content[0]?.type === "text"
        ? response.content[0].text
        : "Sorry, I couldn't generate a response. Please try again.";

    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({
      reply: "I'm having a moment — please try again shortly!",
    });
  }
}
