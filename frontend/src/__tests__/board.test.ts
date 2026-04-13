import { describe, it, expect } from "vitest";
import { dummyData } from "../../data/dummyData";

describe("Kanban Board Logic", () => {
  it("should have 5 columns in dummy data", () => {
    expect(dummyData.columns).toHaveLength(5);
  });

  it("should have correct column titles", () => {
    const titles = dummyData.columns.map((c) => c.title);
    expect(titles).toEqual(["Backlog", "To Do", "In Progress", "Review", "Done"]);
  });

  it("should have cards in columns", () => {
    dummyData.columns.forEach((col) => {
      expect(col.cards).toBeDefined();
      col.cards.forEach((card) => {
        expect(card.id).toBeDefined();
        expect(card.title).toBeTruthy();
        expect(card.details).toBeTruthy();
      });
    });
  });
});
