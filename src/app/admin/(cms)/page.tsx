import Link from "next/link";
import { PageHero } from "@/components/ui/page-hero";
import { ButtonLink } from "@/components/ui/button";
import { ArrowRight } from "@/components/icons";

export default function AdminIndexPlaceholder() {
  return (
    <>
      <PageHero eyebrow="Admin" title="Dashboard" />
      <ButtonLink href="/admin/dashboard">
        Go to dashboard <ArrowRight width={14} height={14} />
      </ButtonLink>
      <Link href="/">Home</Link>
    </>
  );
}
