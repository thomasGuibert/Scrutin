import { notFound } from "next/navigation";
import { LienPeriode } from "@/app/_components/LienPeriode";
import { Breadcrumb, type BreadcrumbItem } from "@/app/_components/Breadcrumb";
import { ComparaisonGroupes } from "@/app/_components/ComparaisonGroupes";
import { ResultatBadge } from "@/app/_components/ResultatBadge";
import { ScrutinBrief } from "@/app/_components/ScrutinBrief";
import { Terme } from "@/app/_components/Terme";
import { TexteGlossaire } from "@/app/_components/TexteGlossaire";
import {
  comparerGroupes,
  explicationsVoteRepository,
  genererFicheScrutinEnrichie,
  getDossier,
  getScrutin,
  taxonomyRepository,
} from "@/app/_composition";
import {
  calculerEffectifTotal,
  calculerVotants,
  formaterDateScrutin,
  formaterTitreScrutin,
  lienScrutinAN,
  notePrisesDeParole,
} from "@/domain/scrutin";
import { trouverEntreeGlossaire } from "@/domain/glossaire";

export function generateStaticParams() {
  return [{ uid: "VTANR5L17V6993" }, { uid: "VTANR5L17V6994" }];
}

export default async function ScrutinPage({
  params,
}: {
  params: Promise<{ uid: string }>;
}) {
  const { uid } = await params;
  const scrutin = await getScrutin(uid);

  if (!scrutin) {
    notFound();
  }

  const comparaison = comparerGroupes(scrutin);
  const dossier = scrutin.dossierRef ? await getDossier(scrutin.dossierRef) : null;
  const contexte = dossier
    ? taxonomyRepository.trouverContexteSousTheme(dossier.sousTheme)
    : null;
  const titreScrutin = formaterTitreScrutin(scrutin.titre);
  const prisesDeParole = notePrisesDeParole(
    scrutin.titre,
    dossier
      ? await explicationsVoteRepository.getByScrutin(dossier.dossierRef, scrutin.uid)
      : null
  );
  const ficheScrutin = await genererFicheScrutinEnrichie(scrutin, dossier);

  const fil: BreadcrumbItem[] = [];
  if (contexte) {
    fil.push({ href: `/theme/${contexte.theme.slug}`, label: contexte.theme.nom });
    if (contexte.branche) {
      fil.push({
        href: `/branche/${contexte.branche.slug}`,
        label: contexte.branche.nom,
      });
    }
    fil.push({
      href: `/sous-theme/${contexte.sousTheme.slug}`,
      label: contexte.sousTheme.nom,
    });
  }
  if (dossier) {
    fil.push({ href: `/dossier/${dossier.dossierRef}`, label: dossier.titre });
  }
  fil.push({ label: titreScrutin });

  return (
    <main>
      <Breadcrumb items={fil} />
      <div className="node-header">
        <span className="dossier-tag">
          <Terme entree={trouverEntreeGlossaire("scrutin")}>Scrutin</Terme>
        </span>
        <h1 className="page-title">
          <TexteGlossaire texte={titreScrutin} />
        </h1>
      </div>
      <p className="node-date">{formaterDateScrutin(scrutin.date)}</p>

      <ScrutinBrief fiche={ficheScrutin} />

      <div className="cmp-block">
        <p className="cmp-title">Décompte du scrutin</p>
        <div className="decompte-row">
          <span className="decompte-item">
            <span className="brief-label">Résultat</span>
            <ResultatBadge resultat={scrutin.resultat} variant="value" />
          </span>
          <span className="decompte-item">
            <span className="brief-label">Votants</span>
            <span className="decompte-value">
              {calculerVotants(scrutin.decompte)}/
              {calculerEffectifTotal(scrutin.positionsParGroupe)}
            </span>
          </span>
          <span className="decompte-item">
            <span className="brief-label">Pour</span>
            <span className="decompte-value">{scrutin.decompte.pour}</span>
          </span>
          <span className="decompte-item">
            <span className="brief-label">Contre</span>
            <span className="decompte-value">{scrutin.decompte.contre}</span>
          </span>
          <span className="decompte-item">
            <span className="brief-label">
              <Terme entree={trouverEntreeGlossaire("abstention")}>Abstentions</Terme>
            </span>
            <span className="decompte-value">
              {scrutin.decompte.abstentions}
            </span>
          </span>
        </div>
      </div>

      {/* Absorbé par le tableau de la Fiche ci-dessus quand des
          Explications de vote curées sont disponibles (issue #59) — pas
          d'affichage en double de la même information. */}
      {prisesDeParole && (
        <div className="prises-parole">
          <span className="brief-label">Prises de parole</span>
          <TexteGlossaire texte={prisesDeParole} />
        </div>
      )}

      {!("explicationsParGroupe" in ficheScrutin) && (
        <ComparaisonGroupes titre="Position par groupe" comparaison={comparaison} />
      )}

      {dossier && (
        <LienPeriode className="back-link" href={`/dossier/${dossier.dossierRef}`}>
          ← Retour à {dossier.titre}
        </LienPeriode>
      )}
      <br />
      <a
        className="source-link"
        href={lienScrutinAN(scrutin)}
        target="_blank"
        rel="noopener noreferrer"
      >
        Voir le scrutin sur l&apos;Assemblée nationale ↗
      </a>
    </main>
  );
}
