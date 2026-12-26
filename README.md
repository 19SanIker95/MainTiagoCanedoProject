# Tiago Canedo — CV website

Personal CV website in Portuguese, English and German (the visitor picks the language).

Static site: `index.html` plus `photo.webp`, no build step. Deployed on Vercel from the `main` branch.

To change content, edit the data arrays (`JOBS`, `EDU`, `CERTS`, `PROJ`) and the translations object `T` near the bottom of `index.html`.

## Livro digital

`livro-digital/` is a standalone demo linked from the projects section: a page-turning gift book with music and a voucher that is encrypted in the page. All of its data is fictional, and the demo answer is `convidado`.

To hide a different text, write it in an HTML file outside the repository, run `node livro-digital/cifrar.mjs "<answer>" secret.html` and paste the result into the `segredo` constant in `livro-digital/index.html`. The encryption is only as strong as the answer: a short or guessable one can be brute-forced.
