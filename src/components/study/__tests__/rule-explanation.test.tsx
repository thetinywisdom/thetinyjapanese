import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RuleExplanation } from "@/components/study/RuleExplanation";

describe("Godan え-row rule tables", () => {
  it("imperative row for る verbs reads 売る → 売れ", () => {
    render(<RuleExplanation verbClass="godan-r" question="imperative" />);
    expect(screen.getByText("売る → 売れ")).toBeInTheDocument();
    expect(screen.queryByText(/売 → /)).toBeNull();
  });

  it("ば row for る verbs reads 売る → 売れば", () => {
    render(<RuleExplanation verbClass="godan-r" question="provisional-eba" />);
    expect(screen.getByText("売る → 売れば")).toBeInTheDocument();
    expect(screen.queryByText("売ば → 売れる")).toBeNull();
  });
});
