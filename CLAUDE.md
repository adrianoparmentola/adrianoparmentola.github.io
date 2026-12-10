# Sito di Adriano Parmentola

Prima di qualsiasi modifica leggi il brief: decide pubblici, ruolo di Misuro
e regole di costruzione.

@docs/brief.md

## Pratica

- Lingue: italiano, inglese, spagnolo. Le stringhe di interfaccia stanno in
  `src/i18n/ui.ts` e le tre lingue restano allineate.
- Prima di pubblicare: `rm -rf .astro && npm run build` deve dare 0 errori.
  Si cancella `.astro` perché la CI rigenera i tipi da zero.
- Verifica su telefono (390px e 360px) e su computer, anche con le animazioni
  ridotte.
- Le modifiche al sito passano da una pull request, un blocco alla volta.
