import type { Metadata } from "next";
import { homeForRole } from "@/lib/roles";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { StudentLanding } from "@/components/landing/student-landing";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "LearnCraft | 우리 학교 교과서를 아는 AI 튜터" },
  description: "교과서 단원에 맞춰 묻고, 내 수준에 맞게 배우고, 그림으로 이해하고, 저장해 두고 다시 공부하는 AI 학습 공간이에요.",
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const { preview } = await searchParams;
  const isPreview = preview === "1" || preview === "true";
  if (!isPreview) {
    const user = await getSession();
    if (user) redirect(homeForRole(user.role));
  }
  return <StudentLanding isPreview={isPreview} />;
}
