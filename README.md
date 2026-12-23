# Lexora

Rank passages with BM25 and inspect the contribution of each search term.

Open index.html in a modern browser. All code, styling and examples are embedded. No installation or network required. Edit the sample, press Rank passages, then export JSON for analysis. Load example resets browser state. Local storage is optional and may be disabled for local files.

## How it works

Unicode tokens are lowercased and matched exactly. BM25 uses k1 = 1.5, b = 0.75 and IDF = ln((N+1)/(df+0.5)). Each passage is a document. Scores are relative, not probabilities. No stemming or semantic model. Try All terms to narrow the sample to two matches.

## Verification

Run node test.cjs with Node 18+ from this directory. The test executes the actual application script using small DOM fixtures. The app accepts at most 500 nonempty lines and 50,000 characters.
