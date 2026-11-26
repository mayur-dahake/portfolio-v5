/**
 * Verifies local resume PDF availability before navigation and shows a quiet toast
 * when the asset is not yet published.
 */
export async function verifyResumeLink(e, resumeUrl, toast) {
  if (!resumeUrl) return;
  if (resumeUrl.startsWith("/") || resumeUrl.includes("resume.pdf")) {
    try {
      const res = await fetch(resumeUrl, { method: "HEAD" });
      if (!res.ok) {
        e.preventDefault();
        toast({
          title: "Resume unavailable",
          description:
            "Please reach out directly via email or LinkedIn for the latest CV."
        });
      }
    } catch {
      e.preventDefault();
      toast({
        title: "Resume unavailable",
        description:
          "Please reach out directly via email or LinkedIn for the latest CV."
      });
    }
  }
}
