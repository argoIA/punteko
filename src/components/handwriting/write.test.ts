import { describe, expect, it } from "vitest";
import { write } from "./write";

describe("write", () => {
  it("joins connected letters into a single stroke", () => {
    expect(write("ll")?.strokes).toHaveLength(1);
  });

  it("lifts the pen between words", () => {
    expect(write("l l")?.strokes).toHaveLength(2);
  });

  it("draws the strokes one after another until the animation ends", () => {
    let end = 0;

    write("hola Andrés")!.strokes.forEach(({ start, duration }) => {
      expect(start).toBeCloseTo(end);
      end = start + duration;
    });

    expect(end).toBeCloseTo(1);
  });

  it("accepts decomposed accents", () => {
    expect(write("Andrés")).toEqual(write("Andrés"));
  });

  it("returns null when a letter is not in the font", () => {
    expect(write("hola Иван")).toBeNull();
  });
});
