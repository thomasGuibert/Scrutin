import { Terme } from "@/app/_components/Terme";
import { decouperAvecGlossaire } from "@/domain/glossaire";

// Affiche un texte en ajoutant une info-bulle sur la première occurrence de
// chaque terme du glossaire. À ne pas utiliser à l'intérieur d'un lien :
// l'info-bulle contient elle-même un lien (pas de lien imbriqué en HTML).
export function TexteGlossaire({ texte }: { texte: string }) {
  return (
    <>
      {decouperAvecGlossaire(texte).map((segment, index) =>
        segment.type === "texte" ? (
          segment.texte
        ) : (
          <Terme key={index} entree={segment.entree}>
            {segment.texte}
          </Terme>
        )
      )}
    </>
  );
}
