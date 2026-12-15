import { describe, expect, it } from "vitest";
import { validateAreaListSearch } from "@/containers/main/store";

const validate = (search: Record<string, unknown>) =>
  validateAreaListSearch(search as Parameters<typeof validateAreaListSearch>[0]);

describe("validateAreaListSearch", () => {
  it("keeps known protection types in their canonical order", () => {
    expect(validate({ protection: "mca,aoi" }).protection).toBe("aoi,mca");
  });

  it("drops unknown and repeated protection types", () => {
    expect(validate({ protection: "ebsa,bogus,ebsa" }).protection).toBe("ebsa");
  });

  it("applies no protection filter when the param is missing, empty or not a string", () => {
    expect(validate({}).protection).toBe("");
    expect(validate({ protection: "" }).protection).toBe("");
    expect(validate({ protection: 1 }).protection).toBe("");
    expect(validate({ protection: ["aoi"] }).protection).toBe("");
  });
});
