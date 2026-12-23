// Glossaire du vocabulaire parlementaire affiché en info-bulle sur le site :
// une définition courte, descriptive, et un lien Wikipédia pour aller plus
// loin. Les termes sont repérés dans les textes affichés (titres de scrutin
// et de dossier, fiches) par decouperAvecGlossaire.

export type EntreeGlossaire = {
  // Identifiant stable de l'entrée (plusieurs formes peuvent y renvoyer).
  cle: string;
  // Formes repérées dans le texte, en minuscules, sans le pluriel (le « s »
  // final optionnel est géré par la recherche).
  formes: string[];
  definition: string;
  wikipedia: string;
};

export const GLOSSAIRE: EntreeGlossaire[] = [
  {
    cle: "scrutin",
    formes: ["scrutin", "scrutin public"],
    definition:
      "Vote de l'Assemblée où le choix de chaque député·e est enregistré et publié nominativement.",
    wikipedia: "https://fr.wikipedia.org/wiki/Vote",
  },
  {
    cle: "projet-de-loi",
    formes: ["projet de loi"],
    definition:
      "Texte de loi déposé par le Gouvernement, après avis du Conseil d'État.",
    wikipedia: "https://fr.wikipedia.org/wiki/Projet_de_loi",
  },
  {
    cle: "proposition-de-loi",
    formes: ["proposition de loi"],
    definition:
      "Texte de loi déposé par un ou plusieurs parlementaires (député·es ou sénateur·ices).",
    wikipedia: "https://fr.wikipedia.org/wiki/Proposition_de_loi",
  },
  {
    cle: "loi-organique",
    formes: ["loi organique", "projet de loi organique", "proposition de loi organique"],
    definition:
      "Loi qui précise l'organisation des pouvoirs publics prévue par la Constitution, adoptée selon une procédure renforcée.",
    wikipedia: "https://fr.wikipedia.org/wiki/Loi_organique",
  },
  {
    cle: "loi-constitutionnelle",
    formes: [
      "projet de loi constitutionnelle",
      "proposition de loi constitutionnelle",
    ],
    definition:
      "Texte qui modifie la Constitution. Il doit être adopté dans les mêmes termes par les deux chambres, puis par référendum ou par le Congrès.",
    wikipedia: "https://fr.wikipedia.org/wiki/Révision_constitutionnelle",
  },
  {
    cle: "loi-de-finances",
    formes: [
      "loi de finances",
      "projet de loi de finances",
      "loi de finances rectificative",
      "projet de loi de finances rectificative",
    ],
    definition:
      "Loi qui fixe chaque année les recettes et les dépenses de l'État (le budget). Une loi de finances rectificative le modifie en cours d'année.",
    wikipedia: "https://fr.wikipedia.org/wiki/Loi_de_finances_en_France",
  },
  {
    cle: "lfss",
    formes: [
      "loi de financement de la sécurité sociale",
      "projet de loi de financement de la sécurité sociale",
    ],
    definition:
      "Loi votée chaque année qui fixe les objectifs de dépenses et les prévisions de recettes de la Sécurité sociale.",
    wikipedia:
      "https://fr.wikipedia.org/wiki/Loi_de_financement_de_la_Sécurité_sociale",
  },
  {
    cle: "proposition-de-resolution",
    formes: ["proposition de résolution"],
    definition:
      "Texte par lequel l'Assemblée exprime un avis ou une position politique, sans valeur législative contraignante.",
    wikipedia: "https://fr.wikipedia.org/wiki/Résolution_(droit)",
  },
  {
    cle: "resolution-europeenne",
    formes: ["proposition de résolution européenne", "résolution européenne"],
    definition:
      "Résolution par laquelle l'Assemblée prend position sur un projet d'acte ou une question de l'Union européenne (article 88-4 de la Constitution).",
    wikipedia: "https://fr.wikipedia.org/wiki/Résolution_(droit)",
  },
  {
    cle: "amendement",
    formes: ["amendement"],
    definition:
      "Proposition de modification d'un texte en cours d'examen, soumise au vote.",
    wikipedia: "https://fr.wikipedia.org/wiki/Amendement_(loi)",
  },
  {
    cle: "sous-amendement",
    formes: ["sous-amendement"],
    definition:
      "Proposition de modification d'un amendement, votée avant l'amendement lui-même.",
    wikipedia: "https://fr.wikipedia.org/wiki/Amendement_(loi)",
  },
  {
    cle: "motion-de-rejet-prealable",
    formes: ["motion de rejet préalable"],
    definition:
      "Motion qui demande de rejeter un texte avant la discussion de ses articles. Adoptée, elle met fin à l'examen du texte à l'Assemblée.",
    wikipedia: "https://fr.wikipedia.org/wiki/Motion_de_rejet_préalable",
  },
  {
    cle: "motion-de-censure",
    formes: ["motion de censure"],
    definition:
      "Motion par laquelle l'Assemblée peut renverser le Gouvernement. Elle doit réunir la majorité absolue des député·es.",
    wikipedia: "https://fr.wikipedia.org/wiki/Motion_de_censure",
  },
  {
    cle: "cmp",
    formes: ["commission mixte paritaire"],
    definition:
      "Commission de sept député·es et sept sénateur·ices chargée de proposer un texte commun quand les deux chambres ne s'accordent pas.",
    wikipedia: "https://fr.wikipedia.org/wiki/Commission_mixte_paritaire",
  },
  {
    cle: "lecture",
    formes: ["première lecture", "deuxième lecture", "nouvelle lecture"],
    definition:
      "Examen d'un texte par une chambre. Le texte fait la navette entre l'Assemblée et le Sénat, d'une lecture à l'autre, jusqu'à un accord.",
    wikipedia: "https://fr.wikipedia.org/wiki/Navette_parlementaire",
  },
  {
    cle: "lecture-definitive",
    formes: ["lecture définitive"],
    definition:
      "Dernier vote, quand l'Assemblée et le Sénat restent en désaccord après la commission mixte paritaire et une nouvelle lecture : à la demande du Gouvernement, l'Assemblée statue seule.",
    wikipedia: "https://fr.wikipedia.org/wiki/Navette_parlementaire",
  },
  {
    cle: "ratification",
    formes: ["ratification"],
    definition:
      "Acte par lequel la France s'engage définitivement dans un traité international. Pour certains traités, le Parlement doit l'autoriser par une loi.",
    wikipedia: "https://fr.wikipedia.org/wiki/Ratification",
  },
  {
    cle: "declaration-du-gouvernement",
    formes: ["déclaration du gouvernement"],
    definition:
      "Déclaration du Gouvernement sur un sujet déterminé, qui peut donner lieu à un débat et à un vote sans engager sa responsabilité (article 50-1 de la Constitution).",
    wikipedia:
      "https://fr.wikipedia.org/wiki/Article_50-1_de_la_Constitution_de_la_Cinquième_République_française",
  },
  {
    cle: "abstention",
    formes: ["abstention"],
    definition:
      "Choix de ne voter ni pour ni contre tout en prenant part au scrutin.",
    wikipedia: "https://fr.wikipedia.org/wiki/Abstention",
  },
];

export type SegmentTexte =
  | { type: "texte"; texte: string }
  | { type: "terme"; texte: string; entree: EntreeGlossaire };

function echapperRegex(texte: string): string {
  return texte.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const FORMES = GLOSSAIRE.flatMap((entree) =>
  entree.formes.map((forme) => ({ forme, entree }))
)
  // Forme la plus longue d'abord : « projet de loi organique » l'emporte sur
  // « projet de loi » quand les deux commencent au même endroit.
  .sort((a, b) => b.forme.length - a.forme.length);

const ENTREE_PAR_FORME = new Map(FORMES.map(({ forme, entree }) => [forme, entree]));

// Le « s » final optionnel couvre le pluriel (amendements, scrutins) ;
// les bornes excluent un mot plus long qui contiendrait la forme.
const MOTIF = new RegExp(
  `(?<![\\p{L}\\p{N}-])(${FORMES.map(({ forme }) => echapperRegex(forme)).join("|")})s?(?![\\p{L}\\p{N}-])`,
  "giu"
);

// Découpe un texte en segments, en marquant la première occurrence de
// chaque entrée du glossaire (les suivantes restent du texte simple, pour
// ne pas surcharger un paragraphe d'info-bulles identiques). Les entrées
// listées dans `deja` (ex. déjà marquées ailleurs sur la page) sont
// ignorées, et celles marquées ici y sont ajoutées.
export function decouperAvecGlossaire(
  texte: string,
  deja: Set<string> = new Set()
): SegmentTexte[] {
  const segments: SegmentTexte[] = [];
  let curseur = 0;

  for (const correspondance of texte.matchAll(MOTIF)) {
    const entree = ENTREE_PAR_FORME.get(correspondance[1].toLowerCase());
    if (!entree || deja.has(entree.cle)) continue;
    deja.add(entree.cle);

    const debut = correspondance.index;
    if (debut > curseur) {
      segments.push({ type: "texte", texte: texte.slice(curseur, debut) });
    }
    segments.push({ type: "terme", texte: correspondance[0], entree });
    curseur = debut + correspondance[0].length;
  }

  if (curseur < texte.length) {
    segments.push({ type: "texte", texte: texte.slice(curseur) });
  }
  return segments;
}

export function trouverEntreeGlossaire(cle: string): EntreeGlossaire {
  const entree = GLOSSAIRE.find((e) => e.cle === cle);
  if (!entree) throw new Error(`Entrée de glossaire inconnue : ${cle}`);
  return entree;
}
