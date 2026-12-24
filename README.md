# Lexora

**Information retrieval** · Search your notes and see exactly how each term contributes to a BM25 score.

![Two ranked passages matching both word and vectors, with their score breakdowns](./preview.png)

**[Download app ZIP](https://github.com/bini804/Lexora/archive/refs/heads/main.zip)** · [Full-size preview](./preview.png) · [Tests](./test.cjs)

Extract the ZIP and open `index.html` in a browser. The app runs offline.

> **Try it** — Search for **word vectors** and select **All terms**. Two passages match. Compare how much each term contributes.

## Using the app

Open index.html in a modern browser. All code, styling and examples are embedded. No installation or network required. Edit the sample, press Rank passages, then export JSON for analysis. Load example resets browser state. Local storage is optional and may be disabled for local files.

## How it works

Unicode tokens are lowercased and matched exactly. BM25 uses k1 = 1.5, b = 0.75 and IDF = ln((N+1)/(df+0.5)). Each passage is a document. Scores are relative, not probabilities. No stemming or semantic model. Try All terms to narrow the sample to two matches.

## Verification

Run node test.cjs with Node 18+ from this directory. The test executes the actual application script using small DOM fixtures. The app accepts at most 500 nonempty lines and 50,000 characters.
