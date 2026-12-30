import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { reviewStatuses } from "@/lib/reviews/contract";
import { ReviewModerationControls } from "./moderation-controls";

vi.mock("./actions", () => ({ moderateReview: async () => {} }));

describe("formularze moderacji opinii", () => {
  const id = "550e8400-e29b-41d4-a716-446655440000";
  for (const status of reviewStatuses) {
    it(`dla ${status} przesyła wszystkie dane każdej dozwolonej decyzji niezależnie od przycisku`, () => {
      const html = renderToStaticMarkup(createElement(ReviewModerationControls, {id, status}));
      const forms = html.match(/<form\b[^>]*>[\s\S]*?<\/form>/g) ?? [];
      expect(forms).toHaveLength(2);
      const targets = forms.map(form => {
        expect(form).toContain(`name="id" value="${id}"`);
        expect(form).toContain(`name="from" value="${status}"`);
        expect(form).toContain('type="hidden" name="to"');
        expect(form).not.toMatch(/<button[^>]*name="to"/);
        return form.match(/name="to" value="([^"]+)"/)?.[1];
      });
      expect(targets.sort()).toEqual(reviewStatuses.filter(to => to !== status).sort());
    });
  }
});
