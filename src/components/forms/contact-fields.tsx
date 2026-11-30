import { TextArea, TextField } from "@/components/ui/field";

/** Coordonnées communes au brief et à la commande ; seuls les champs obligatoires changent. */
export function ContactFields({ prefix, errors, order }: { prefix: string; errors: Record<string, string>; order?: boolean }) {
  return (
    <>
      <div className="grid cols-fill-70 gap-4">
        <TextField id={`${prefix}-nom`} name="name" label="Prénom et nom" placeholder="Awa Diop" autoComplete="name" minLength={2} error={errors.name} />
        <TextField
          id={`${prefix}-entreprise`}
          name="company"
          label="Entreprise"
          placeholder="Nom de votre structure"
          autoComplete="organization"
          optional
          error={errors.company}
        />
        <TextField
          id={`${prefix}-tel`}
          name="phone"
          type="tel"
          label="WhatsApp ou téléphone"
          placeholder="+221 …"
          autoComplete="tel"
          error={errors.phone}
        />
        <TextField
          id={`${prefix}-email`}
          name="email"
          type="email"
          label="E-mail"
          placeholder="vous@exemple.com"
          autoComplete="email"
          optional={!order}
          error={errors.email}
        />
      </div>
      <TextArea
        id={`${prefix}-message`}
        name="message"
        label={order ? "Quelque chose à nous dire ?" : "Votre projet en deux lignes"}
        placeholder={order ? "Lien vers votre site actuel, inspirations…" : "Ce que vous aimeriez obtenir…"}
        optional
        error={errors.message}
      />
    </>
  );
}
