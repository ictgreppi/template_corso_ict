---
title: "1.1 Lezione di Esempio"
description: "Modello di lezione teorica nello standard didattica-starlight."
sidebar:
  order: 1
---

### Introduzione

Questa pagina è un esempio pronto all'uso che puoi modificare o duplicare per creare le tue lezioni teoriche. La struttura garantisce leggibilità alla LIM, su desktop, su smartphone e in stampa PDF.

### Sviluppo dell'Argomento

#### 1. Concetto principale

Usa sottotitoli numerati `#### 1.`, `#### 2.`, `#### 3.` così appariranno automaticamente anche nell'indice laterale a scomparsa (`📑 Indice`).

Puoi formattare comandi, porte o identificatori inline come `192.168.1.0/24` o `npm run dev` e inserire tabelle comparative pulite:

| Elemento | Ruolo | Note |
| :--- | :--- | :--- |
| Teoria | Spiegazione concettuale | Moduli numerati `Lezioni/moduloN/` |
| Laboratorio | Esercizi e pratica | Sottomodulo dedicato `Lezioni/moduloN/lab/` |

:::tip[Idea chiave]
Mantieni le lezioni teoriche focalizzate su **1 ora d'aula** (`1.000–1.600` parole), spostando esercitazioni estese e script lunghi nel sottomodulo `lab/` del modulo.
:::

:::caution[Errore tipico in verifica]
Ricorda sempre di racchiudere tra virgolette nel frontmatter YAML i titoli che contengono i due punti seguiti da spazio (`: `).
:::

### Mettiti alla prova (Domande Flash)

<details>
<summary>1. Come si apre l'indice della lezione su desktop?</summary>
Cliccando sul pulsante **📑 Indice** nella barra superiore (oppure sulla pillola di avanzamento in basso a destra).
</details>

<details>
<summary>2. Come si attiva il tema chiaro anti-abbagliamento per la LIM?</summary>
Dal selettore del tema in alto a destra nella barra degli strumenti.
</details>

<details>
<summary>3. Dove vanno inseriti gli esercizi pratici lunghi?</summary>
Nel sottomodulo <strong>🧪 Laboratorio Modulo N</strong> (<code>src/content/docs/Lezioni/moduloN/lab/</code>).
</details>

### Sintesi

- **Palette Matrix Terminale Curato:** tema scuro riposante di default e tema chiaro **Salva-LIM**.
- **Strumenti LIM integrati:** zoom `A-`/`A+`, indice a scomparsa e modalità schermo intero persistenti in `localStorage`.
- **Stampa pulita:** pulsante centralizzato in fondo a ogni pagina per salvare in PDF senza menu o barre laterali.

### Glossario

- **LIM:** Lavagna Interattiva Multimediale, usata per la proiezione delle dispense in aula.
- **Starlight:** framework di documentazione basato su Astro utilizzato per i siti didattici del dipartimento.
