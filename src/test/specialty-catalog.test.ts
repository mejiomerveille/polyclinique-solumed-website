import { describe, expect, it } from "vitest";
import { careFamilies, getSpecialty, specialtyCatalog, unitsByFamily } from "@/lib/specialty-catalog";
import { specialtyDetails } from "@/lib/specialty-details";
import { pick } from "@/lib/i18n";

describe("Catalogue des unités de soins", () => {
  it("contient les 29 unités demandées, avec un identifiant unique", () => {
    expect(specialtyCatalog).toHaveLength(29);
    expect(new Set(specialtyCatalog.map((unit) => unit.slug)).size).toBe(29);
  });

  it("respecte la répartition des six familles du document", () => {
    expect(careFamilies).toHaveLength(6);
    expect(Object.fromEntries(careFamilies.map((family) => [family.id, unitsByFamily(family.id).length]))).toEqual({
      urgences: 3,
      "mere-enfant": 5,
      "sante-quotidienne": 10,
      chirurgie: 4,
      sens: 3,
      diagnostic: 4,
    });
  });

  it("fournit une fiche bilingue pour chaque unité", () => {
    for (const unit of specialtyCatalog) {
      expect(getSpecialty(unit.slug)).toBe(unit);
      expect(pick(unit.name, "fr")).not.toBe("");
      expect(pick(unit.name, "en")).not.toBe("");
      expect(pick(unit.tagline, "fr")).not.toBe("");
      expect(pick(unit.tagline, "en")).not.toBe("");
      expect(pick(unit.intro, "fr")).not.toBe("");
      expect(pick(unit.intro, "en")).not.toBe("");
      expect(unit.img).not.toBe("");
      expect(specialtyDetails[unit.slug], unit.slug).toBeDefined();
    }
  });

  it("ne publie pas les consignes internes ni les anciens numéros", () => {
    const publishedContent = JSON.stringify({ specialtyCatalog, specialtyDetails });
    expect(publishedContent).not.toContain("À valider avant publication");
    expect(publishedContent).not.toContain("To confirm before publication");
    expect(publishedContent).not.toContain("686 204 678");
    expect(publishedContent).not.toContain("652 487 154");
  });
});
