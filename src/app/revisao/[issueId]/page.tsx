import { notFound } from "next/navigation";
import { AUDIT_ISSUES, getIssueById } from "@/data";
import { IssueReviewClient } from "@/components/IssueReviewClient";

export function generateStaticParams() {
  return AUDIT_ISSUES.map((issue) => ({ issueId: issue.id }));
}

export default async function IssueReviewPage({
  params,
}: {
  params: Promise<{ issueId: string }>;
}) {
  const { issueId } = await params;
  const issue = getIssueById(issueId);
  if (!issue) {
    notFound();
  }
  return <IssueReviewClient key={issue.id} issue={issue} />;
}
