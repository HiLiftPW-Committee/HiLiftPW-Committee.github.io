---
layout: default
permalink: /HLPW6/TFG_AIML/results/
title: HiLiftAeroML TC4 Results
nav: false
---

<link rel="stylesheet" href="{{ '/assets/tc4-results/results.css' | relative_url }}">
<script src="https://cdn.plot.ly/plotly-2.35.2.min.js" defer></script>
<script src="{{ '/assets/tc4-results/results.js' | relative_url }}" defer></script>

<section class="tc4-results" data-tc4-results="{{ '/assets/tc4-results/results.json' | relative_url }}">
  <h1>HiLiftAeroML results</h1>
  <p>HLPW6 Test Case 4 · <a href="{{ '/HLPW6/TFG_AIML/' | relative_url }}">Submission guidelines</a></p>
  <p data-status role="status">Loading results…</p>
  <div data-results hidden>
    <div class="tc4-controls">
      <label>Comparison group <select data-group></select></label>
      <a data-download download="tc4-results.json">Download results (JSON)</a>
    </div>
    <div class="tc4-table">
      <table>
        <caption>Scores for the selected split, track and evaluator version</caption>
        <thead><tr><th scope="col">Rank</th><th scope="col">Method</th><th scope="col">Overall</th><th scope="col">Fields</th><th scope="col">Forces</th><th scope="col">Profiles</th></tr></thead>
        <tbody data-score-rows></tbody>
      </table>
    </div>
    <section data-profiles hidden aria-label="Published profiles">
      <h2>Pressure and velocity profiles</h2>
      <div class="tc4-controls">
        <label>Method <select data-method></select></label>
        <label>Case <select data-case></select></label>
        <label>Station <select data-station></select></label>
      </div>
      <div class="tc4-plot" data-plot aria-label="CFD and prediction profile chart"></div>
      <p data-plot-status role="status"></p>
    </section>
  </div>
  <noscript><p>Enable JavaScript to view the scores and profiles.</p></noscript>
</section>
