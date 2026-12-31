# Lexora

![Engine](https://img.shields.io/badge/JavaScript-Browser-126459) · [Run from a terminal](#run-from-a-terminal) · [Animated walkthrough](#local-walkthrough)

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

## Local walkthrough

![Animated walkthrough of Lexora showing ranked explanations with synthetic data](./tour.gif)

[Open the second screenshot](./example.png)

### Run from a terminal

Use Git and Python 3.10 or newer. Python serves the static files on your computer. The calculations run in your browser. On Windows you can replace `python` with `py`.

```sh
git clone https://github.com/bini804/Lexora.git
cd Lexora
python -m http.server 8180 --bind 127.0.0.1
```

Visit [localhost on port 8180](http://127.0.0.1:8180/). Stop the server with Ctrl+C. With Node.js 20 or newer, run the tests from the same folder.

```sh
node --test test.cjs
```

### Architecture

```mermaid
flowchart LR
    A["Passage collection"] --> B["BM25 term weights"]
    B --> C["Ranked explanations"]
```

