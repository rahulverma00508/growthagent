import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import Home from "@/app/page";

describe("GrowthAgent home page", () => {
  it("renders the M1 foundation message", () => {
    render(<Home />);

    expect(
      screen.getByRole("heading", {
        name: /foundation for ai-powered growth and agentic commerce/i,
      }),
    ).toBeInTheDocument();
    expect(screen.getByText(/platform foundation/i)).toBeInTheDocument();
  });
});
