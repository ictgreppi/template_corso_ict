# Template Corso ICT — I.I.S.S. Alessandro Greppi

Modello base Astro + Starlight nello stile **Matrix Terminale Curato** (tema scuro riposante + tema chiaro *Salva-LIM*, tipografia `Atkinson Hyperlegible` + `JetBrains Mono`, barra LIM, indice analitico a scomparsa e stampa PDF pulita).

## Come creare un nuovo corso da questo template

1. Su GitHub clicca **Use this template → Create a new repository** dentro l'organizzazione `ictgreppi` (es. `informatica_quarta`).
2. Clona il nuovo repository sul tuo PC e installa le dipendenze:
   ```powershell
   npm install
   ```
3. Personalizza `astro.config.mjs`:
   - aggiorna `base: '/NOME_NUOVO_REPO'`;
   - aggiorna `title`, `description` e la `sidebar` dei tuoi moduli.
4. Aggiorna la dashboard iniziale in `src/content/docs/index.mdx` e inserisci le lezioni in `src/content/docs/Lezioni/`.
5. Avvia l'anteprima locale:
   ```powershell
   npm run dev
   ```
6. Su GitHub, nel nuovo repository, attiva **Settings → Pages → Source: GitHub Actions**: ad ogni `git push` su `main`, il sito verrà pubblicato automaticamente su `https://ictgreppi.github.io/NOME_NUOVO_REPO/`.
