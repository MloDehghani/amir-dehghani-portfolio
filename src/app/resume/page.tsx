import type { Metadata } from "next";
import { ResumeView } from "@/components/resume-view";

export const metadata: Metadata = {
  title: "رزومه",
  description:
    "نسخه قابل چاپ رزومه امیر حسین دهقانی، توسعه‌دهنده ارشد فول‌استک. متن فارسی قابل انتخاب و مناسب ذخیره PDF است.",
};

export default function ResumePage() {
  return <ResumeView />;
}
