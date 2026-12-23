import { describe, expect, it } from "vitest";
import { decouperAvecGlossaire, GLOSSAIRE } from "@/domain/glossaire";

function termes(texte: string) {
  return decouperAvecGlossaire(texte)
    .filter((s) => s.type === "terme")
    .map((s) => (s.type === "terme" ? [s.texte, s.entree.cle] : []));
}

describe("decouperAvecGlossaire", () => {
  it("repère les termes d'un titre de scrutin en conservant le texte d'origine", () => {
    const texte =
      "La motion de rejet préalable sur le projet de loi (première lecture).";
    const segments = decouperAvecGlossaire(texte);

    expect(segments.map((s) => s.texte).join("")).toBe(texte);
    expect(termes(texte)).toEqual([
      ["motion de rejet préalable", "motion-de-rejet-prealable"],
      ["projet de loi", "projet-de-loi"],
      ["première lecture", "lecture"],
    ]);
  });

  it("préfère la forme la plus longue", () => {
    expect(termes("L'ensemble du projet de loi organique")).toEqual([
      ["projet de loi organique", "loi-organique"],
    ]);
    expect(termes("le sous-amendement n° 12")).toEqual([
      ["sous-amendement", "sous-amendement"],
    ]);
  });

  it("ignore la casse, accepte le pluriel et ne marque que la première occurrence", () => {
    expect(
      termes("Proposition de loi et amendements ; une autre proposition de loi.")
    ).toEqual([
      ["Proposition de loi", "proposition-de-loi"],
      ["amendements", "amendement"],
    ]);
  });

  it("ne repère pas un terme au milieu d'un mot plus long", () => {
    expect(termes("les scrutinateurs")).toEqual([]);
  });

  it("couvre la commission mixte paritaire", () => {
    expect(
      termes("Le texte de la commission mixte paritaire sur la proposition de loi")
    ).toEqual([
      ["commission mixte paritaire", "cmp"],
      ["proposition de loi", "proposition-de-loi"],
    ]);
  });

  it("chaque entrée pointe vers Wikipédia en français", () => {
    for (const entree of GLOSSAIRE) {
      expect(entree.wikipedia).toMatch(/^https:\/\/fr\.wikipedia\.org\/wiki\//);
    }
  });
});
