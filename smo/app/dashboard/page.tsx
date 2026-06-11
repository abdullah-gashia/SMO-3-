import { prisma } from "@/lib/prisma";
import DashboardTable from "@/components/DashboardTable";

export const dynamic = "force-dynamic";

const DASHBOARD_PUBLIC = true;

export default async function DashboardPage() {
  if (!DASHBOARD_PUBLIC) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "var(--display)",
          color: "var(--muted)",
        }}
      >
        Not available
      </div>
    );
  }

  const raw = await prisma.submission.findMany({
    orderBy: { createdAt: "desc" },
  });

  // Cast Json columns to their runtime shapes; values are always objects we write.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const submissions = raw as any[];

  return (
    <>
      <div className="space" />
      <div className="stars" />
      <DashboardTable submissions={submissions} />
    </>
  );
}
