import { prisma } from "@/lib/prisma";
import { scoreSubmission } from "@/lib/quiz";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { fullName, nickname, major, instagram, phone, answers } = body;

    if (!fullName?.trim() || !nickname?.trim()) {
      return Response.json(
        { error: "fullName and nickname are required" },
        { status: 400 }
      );
    }

    const { scores, house } = scoreSubmission(answers ?? {});

    const submission = await prisma.submission.create({
      data: {
        fullName: fullName.trim(),
        nickname: nickname.trim(),
        major: major?.trim() || null,
        instagram: instagram?.trim() || null,
        phone: phone?.trim() || null,
        house,
        scores,
        answers: answers ?? {},
      },
    });

    return Response.json({ ok: true, id: submission.id, house, scores });
  } catch (err) {
    console.error("[submit]", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
