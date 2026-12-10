"use strict";

const tc4 = document.querySelector("[data-tc4-results]");

if (tc4) {
  const control = (name) => tc4.querySelector(`[data-${name}]`);
  const groups = new Map();
  const groupMenu = control("group");
  const methodMenu = control("method");
  const caseMenu = control("case");
  const stationMenu = control("station");

  function options(select, values) {
    select.replaceChildren(...values.map(([value, label]) => new Option(label, value)));
  }

  function track(scope) {
    return scope === "surface_only" ? "Surface only" : "Surface and volume";
  }

  function groupLabel(entry) {
    return [entry.split, track(entry.scope), entry.evaluator].join(" · ");
  }

  function currentEntries() {
    return groups.get(groupMenu.value);
  }

  function methodsWithProfiles() {
    return currentEntries().filter((entry) => entry.case_profiles.length);
  }

  function showPlot() {
    const entry = methodsWithProfiles()[Number(methodMenu.value)];
    const profile = entry?.case_profiles[Number(caseMenu.value)];
    const series = profile?.series[Number(stationMenu.value)];
    const plotStatus = control("plot-status");
    if (!series) return;
    if (!globalThis.Plotly) {
      plotStatus.textContent = "Unable to load the profile chart.";
      return;
    }
    plotStatus.textContent = "";
    const trace = (name, values, color) => ({
      name, x: series.coordinate, y: values, mode: "lines", connectgaps: false,
      line: { color, width: 2 },
    });
    const traces = [trace("CFD reference", series.truth, "#374151")];
    if (series.prediction) traces.push(trace(entry.method, series.prediction, "#2563a8"));
    globalThis.Plotly.react(control("plot"), traces, {
      xaxis: { title: { text: series.x_label } },
      yaxis: { title: { text: series.y_label } },
      legend: { orientation: "h" },
      margin: { l: 65, r: 20, t: 20, b: 55 },
    }, { responsive: true, displaylogo: false }).catch(() => {
      plotStatus.textContent = "Unable to render this profile.";
    });
  }

  function showStations() {
    const entry = methodsWithProfiles()[Number(methodMenu.value)];
    const profile = entry.case_profiles[Number(caseMenu.value)];
    options(stationMenu, profile.series
      .map((series, index) => [index, series])
      .filter(([, series]) => series.prediction)
      .map(([index, series]) => [index, `${series.panel === "cp" ? "Cp" : "Velocity"} ${series.station}`]));
    showPlot();
  }

  function showCases() {
    const entry = methodsWithProfiles()[Number(methodMenu.value)];
    options(caseMenu, entry.case_profiles.map((profile, index) => [index, profile.case_id]));
    showStations();
  }

  function showGroup() {
    const entries = currentEntries();
    const rows = entries.map((entry) => {
      const row = document.createElement("tr");
      for (const value of [
        entry.rank ?? "—", entry.method, `${entry.overall.toFixed(1)} / ${entry.maximum}`,
        entry.fields.toFixed(1), entry.forces.toFixed(1), entry.profiles.toFixed(1),
      ]) {
        const cell = row.insertCell();
        cell.textContent = value;
      }
      return row;
    });
    control("score-rows").replaceChildren(...rows);
    const methods = methodsWithProfiles();
    control("profiles").hidden = !methods.length;
    if (methods.length) {
      options(methodMenu, methods.map((entry, index) => [index, entry.method]));
      showCases();
    }
  }

  async function loadResults() {
    const response = await fetch(tc4.dataset.tc4Results);
    if (!response.ok) throw new Error("Could not load results");
    const snapshot = await response.json();
    if (snapshot.schema !== "hlpw6-tc4-public-results-v1" || !Array.isArray(snapshot.results)) {
      throw new Error("Invalid results snapshot");
    }
    const status = control("status");
    if (!snapshot.results.length) {
      status.textContent = "No approved TC4 results have been published yet.";
      return;
    }
    if (snapshot.preview) status.textContent = "Preview results";
    else status.hidden = true;
    for (const entry of snapshot.results) {
      if (!groups.has(entry.group)) groups.set(entry.group, []);
      groups.get(entry.group).push(entry);
    }
    const labels = [...groups.values()].map(([entry]) => groupLabel(entry));
    options(groupMenu, [...groups.keys()].map((group, index) => {
      const label = labels[index];
      const variant = labels.filter((value) => value === label).length > 1;
      return [group, variant ? `${label} · ${group.slice(0, 7)}` : label];
    }));
    control("results").hidden = false;
    control("download").href = tc4.dataset.tc4Results;
    showGroup();
  }

  groupMenu.addEventListener("change", showGroup);
  methodMenu.addEventListener("change", showCases);
  caseMenu.addEventListener("change", showStations);
  stationMenu.addEventListener("change", showPlot);
  loadResults().catch(() => {
    control("results").hidden = true;
    control("status").hidden = false;
    control("status").textContent = "TC4 results are temporarily unavailable.";
  });
}
