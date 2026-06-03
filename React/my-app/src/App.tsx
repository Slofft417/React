import { useState } from "react";
import "./App.css";
import { analysisSummary, topReaches, watersheds } from "./data/aacounty";

type SortMode = "risk" | "acres" | "streams";

const sortLabels: Record<SortMode, string> = {
  risk: "Flood risk",
  acres: "Acreage",
  streams: "Stream count",
};

function formatNumber(value: number) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0,
  }).format(value);
}

function formatDecimal(value: number, digits = 1) {
  return new Intl.NumberFormat("en-US", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);
}

function riskBand(score: number) {
  if (score >= 60) return "high";
  if (score >= 40) return "elevated";
  if (score >= 25) return "moderate";
  return "steady";
}

function App() {
  const [query, setQuery] = useState("");
  const [sortMode, setSortMode] = useState<SortMode>("risk");
  const [selectedId, setSelectedId] = useState(watersheds[0].id);

  const visibleWatersheds = watersheds
    .filter((watershed) => {
      const haystack = [
        watershed.name,
        watershed.code,
        watershed.basin,
        watershed.letter,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(query.trim().toLowerCase());
    })
    .sort((left, right) => {
      if (sortMode === "acres") return right.acres - left.acres;
      if (sortMode === "streams") return right.streamCount - left.streamCount;
      return right.floodRiskScore - left.floodRiskScore;
    });

  const selectedWatershed =
    watersheds.find((watershed) => watershed.id === selectedId) ?? watersheds[0];

  const selectedReaches = topReaches.filter(
    (reach) => reach.watershedCanonical === selectedWatershed.canonical,
  );

  const activeReachList =
    selectedReaches.length > 0 ? selectedReaches : topReaches.slice(0, 6);

  return (
    <main className="app-shell">
      <header className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Anne Arundel County GIS</p>
          <h1>Watershed risk explorer</h1>
          <p className="hero-text">
            This React app uses analysis output from the `CodexGIS` directory to
            browse watersheds, compare flood risk signals, and inspect the
            highest-priority stream reaches.
          </p>
        </div>
        <div className="source-callout">
          <p className="panel-label">Source snapshot</p>
          <strong>{analysisSummary.watersheds} watersheds</strong>
          <span>{formatNumber(analysisSummary.reaches)} reaches analyzed</span>
          <span>Top flood-risk basin: {analysisSummary.topFloodRisk}</span>
        </div>
      </header>

      <section className="metric-grid" aria-label="GIS summary">
        <article className="metric-card">
          <p className="panel-label">Watershed coverage</p>
          <strong>{analysisSummary.watershedsWithReachMatches}/13</strong>
          <span>Basins with matched stream reaches</span>
        </article>
        <article className="metric-card">
          <p className="panel-label">Largest basin</p>
          <strong>{analysisSummary.topWatershed}</strong>
          <span>Most acreage in the county snapshot</span>
        </article>
        <article className="metric-card">
          <p className="panel-label">Top reach</p>
          <strong>{analysisSummary.topReach}</strong>
          <span>Highest stormwater score in the sample</span>
        </article>
        <article className="metric-card">
          <p className="panel-label">Current sorting</p>
          <strong>{sortLabels[sortMode]}</strong>
          <span>{visibleWatersheds.length} matching watersheds</span>
        </article>
      </section>

      <section className="toolbar" aria-label="Watershed controls">
        <label className="search-field">
          <span>Search watersheds</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Try Severn, Patuxent, or 02-13"
          />
        </label>

        <div className="sort-group" role="group" aria-label="Sort watersheds">
          {(["risk", "acres", "streams"] as SortMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              className={mode === sortMode ? "sort-chip active" : "sort-chip"}
              onClick={() => setSortMode(mode)}
            >
              {sortLabels[mode]}
            </button>
          ))}
        </div>
      </section>

      <section className="workspace">
        <aside className="panel watershed-list">
          <div className="panel-head">
            <div>
              <p className="panel-label">Watershed list</p>
              <h2>County basins</h2>
            </div>
            <span className="panel-meta">{visibleWatersheds.length} visible</span>
          </div>

          <div className="list-scroll">
            {visibleWatersheds.map((watershed) => {
              const band = riskBand(watershed.floodRiskScore);
              const isSelected = watershed.id === selectedWatershed.id;

              return (
                <button
                  key={watershed.id}
                  type="button"
                  className={isSelected ? "watershed-row selected" : "watershed-row"}
                  onClick={() => setSelectedId(watershed.id)}
                >
                  <span className={`risk-dot ${band}`} aria-hidden="true" />
                  <span className="watershed-copy">
                    <strong>{watershed.name}</strong>
                    <small>
                      {watershed.code} | {watershed.basin}
                    </small>
                  </span>
                  <span className="watershed-score">
                    {formatDecimal(watershed.floodRiskScore)}
                  </span>
                </button>
              );
            })}
          </div>
        </aside>

        <section className="panel map-stage">
          <div className="panel-head">
            <div>
              <p className="panel-label">Watershed matrix</p>
              <h2>Risk-ranked basin stage</h2>
            </div>
            <span className={`risk-pill ${riskBand(selectedWatershed.floodRiskScore)}`}>
              {riskBand(selectedWatershed.floodRiskScore)}
            </span>
          </div>

          <div className="watershed-grid">
            {visibleWatersheds.map((watershed) => {
              const band = riskBand(watershed.floodRiskScore);
              const isSelected = watershed.id === selectedWatershed.id;

              return (
                <button
                  key={watershed.id}
                  type="button"
                  className={isSelected ? "watershed-tile selected" : "watershed-tile"}
                  data-band={band}
                  onClick={() => setSelectedId(watershed.id)}
                >
                  <span className="tile-name">{watershed.name}</span>
                  <span className="tile-score">
                    Risk {formatDecimal(watershed.floodRiskScore)}
                  </span>
                  <span className="tile-meta">
                    {formatNumber(watershed.acres)} acres | {watershed.streamCount} reaches
                  </span>
                </button>
              );
            })}
          </div>

          <p className="map-note">
            This is a data-first basin stage, not a geographic map. It is
            intentionally using the county analysis outputs as the first React GIS
            surface before we wire in live geometry.
          </p>
        </section>

        <aside className="panel detail-panel">
          <div className="panel-head">
            <div>
              <p className="panel-label">Selected watershed</p>
              <h2>{selectedWatershed.name}</h2>
            </div>
            <span className="panel-meta">{selectedWatershed.code}</span>
          </div>

          <div className="detail-metrics">
            <article>
              <span>Acreage</span>
              <strong>{formatNumber(selectedWatershed.acres)}</strong>
            </article>
            <article>
              <span>Perimeter miles</span>
              <strong>{formatDecimal(selectedWatershed.perimeterMiles)}</strong>
            </article>
            <article>
              <span>Stream count</span>
              <strong>{formatNumber(selectedWatershed.streamCount)}</strong>
            </article>
            <article>
              <span>Avg reach score</span>
              <strong>{formatDecimal(selectedWatershed.avgReachScore)}</strong>
            </article>
            <article>
              <span>Avg impervious %</span>
              <strong>{formatDecimal(selectedWatershed.avgImpervious)}</strong>
            </article>
            <article>
              <span>Compactness</span>
              <strong>{formatDecimal(selectedWatershed.compactness, 2)}</strong>
            </article>
          </div>

          <div className="detail-callout">
            <p className="panel-label">Interpretation</p>
            <p>
              {selectedWatershed.name} sits in the {selectedWatershed.basin} group
              and carries a flood-risk score of{" "}
              {formatDecimal(selectedWatershed.floodRiskScore)}. The current signal
              blends basin size, reach activity, and impervious-surface pressure.
            </p>
          </div>
        </aside>
      </section>

      <section className="panel reaches-panel">
        <div className="panel-head">
          <div>
            <p className="panel-label">Reach watchlist</p>
            <h2>
              {selectedReaches.length > 0
                ? `Highest-pressure reaches in ${selectedWatershed.name}`
                : "Highest-pressure reaches across the current sample"}
            </h2>
          </div>
          <span className="panel-meta">{activeReachList.length} shown</span>
        </div>

        <div className="reach-grid">
          {activeReachList.map((reach) => (
            <article key={reach.id} className="reach-card">
              <div className="reach-topline">
                <strong>{reach.name}</strong>
                <span>{reach.reachId}</span>
              </div>
              <p>{reach.watershedName}</p>
              <div className="reach-stats">
                <span>{reach.type}</span>
                <span>Stormwater {formatDecimal(reach.stormwaterScore)}</span>
                <span>Impervious {formatDecimal(reach.imperviousPercent)}%</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="panel source-panel">
        <div className="panel-head">
          <div>
            <p className="panel-label">Data provenance</p>
            <h2>Files used from CodexGIS</h2>
          </div>
        </div>
        <ul className="source-list">
          <li>`CodexGIS/aacounty_analysis_output/analysis_summary.json`</li>
          <li>`CodexGIS/aacounty_analysis_output/flood_risk_enriched.csv`</li>
          <li>`CodexGIS/aacounty_analysis_output/reaches_enriched.csv`</li>
          <li>`CodexGIS/aacounty_analysis_output/watersheds_enriched.csv`</li>
        </ul>
      </section>
    </main>
  );
}

export default App;
