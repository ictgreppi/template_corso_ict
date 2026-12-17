# Linee Guida del Progetto Didattico (Astro + Starlight)

Questo repository è il **template ufficiale** per i siti didattici del Dipartimento ICT (I.I.S.S. Alessandro Greppi — Prof. Privitera), allineato alla skill globale `didattica-starlight`.

## Principi Didattici
- **Taglio teorico d'aula (1 ora/lezione):** ogni lezione teorica è progettata per **1 ora di lezione frontale alla LIM** (target `1.000–1.600` parole), calibrata sull'età degli studenti del corso.
- **Laboratori come sottomoduli `lab/` di ciascun modulo:** eserciziari, attività pratiche, esercitazioni guidate su carta e script lunghi risiedono nella sottocartella `lab/` del relativo modulo (`src/content/docs/Lezioni/<modulo>/lab/`), esposti in sidebar sotto `🧪 Laboratorio Modulo N` (o `🧪 Esercitazioni Modulo N`) e collegati da Overview e lezioni tramite box `:::tip`.
- **Educazione Civica:** inserire la sezione `🤖 Educazione Civica` **solo** nei corsi in cui è prevista dalla programmazione (non lasciare mai sezioni vuote in sidebar).

## Struttura Standard di Ogni Modulo
1. `00-overview<N>.md` — Mappa del modulo, obiettivi e collegamento a `lab/`.
2. `01-lezione<N1>.md/.mdx` .. `<K>-lezione<NK>.md/.mdx` — Lezioni numerate `<N>.<K>` con struttura obbligatoria: `Introduzione` → `Sviluppo dell'Argomento` → `:::tip[Idea chiave]` / `:::caution[Errore tipico in verifica]` → `Mettiti alla prova (Domande Flash)` (`3` `<details>`) → `Sintesi` → `Glossario`.
3. `<ultimo>-ripasso<N>.md` — Ripasso Generale (`25–35` domande aperte `<details>`).
4. `lab/` — Schede pratiche o esercitazioni guidate del modulo.

## Aggiornamento Changelog e Regole Tecniche
- **Badge di revisione in home:** `src/components/RevisionBadge.astro` legge automaticamente data e novità da `src/data/changelog.json`. A ogni modifica significativa ai contenuti didattici, aggiungere una voce sintetica in cima a `src/data/changelog.json` (`date: "YYYY-MM-DD"`, `version`, `changes: [...]`).
- **Stampa PDF & Header pulito:** stampa centralizzata in `src/components/PageFooter.astro`; nessuna barra di avanzamento/LED nell'header (niente `ScrollProgress`) e nessun `<button onclick="window.print()">` nei file Markdown.
- **Schemi SVG e componenti Astro:** negli `<svg>` inline in `.md`/`.mdx` usare indentazione massima di **2 spazi** e **zero righe vuote** dentro `<figure class="schema-svg">`; nei componenti `.astro` applicare sempre `not-content`.
- **MDX, YAML e Codifica:** mantenere `markdown: { gfm: true }` in `astro.config.mjs`; racchiudere tra virgolette `"..."` i titoli/descrizioni YAML con `: `; niente LaTeX `$...$` (KaTeX non configurato); dentro `<p>`/`<summary>` usare `<code>...</code>` (mai backtick crudi); mantenere codifica UTF-8 rigorosa.
- **Verifica build obbligatoria:** prima di concludere ogni modifica eseguire `$env:ASTRO_TELEMETRY_DISABLED="1"; npm run build` e verificare `0` errori e `0` link rotti.
