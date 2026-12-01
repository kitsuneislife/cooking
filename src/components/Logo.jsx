// Logotipo: adesivo com placa de renda rosa, "Cozinhe Comigo" em letras gordinhas,
// chapeuzinho de chef, colher de pau e cupcake. Arte gerada no Gemini e recortada
// em `public/brand/` (o PNG é o mesmo desenho, para o README e quem não lê WebP).
// `as` escolhe a tag (h1 na tela de título).
export default function Logo({ as: Tag = "p", className = "" }) {
  return (
    <Tag className={`logo ${className}`}>
      <picture>
        <source srcSet="/brand/logo.webp" type="image/webp" />
        <img src="/brand/logo.png" alt="Cozinhe Comigo" width="891" height="635" decoding="async" />
      </picture>
    </Tag>
  );
}
