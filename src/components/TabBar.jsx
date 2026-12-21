import "./TabBar.css";

/** Barre d'onglets flottante façon verre, avec une bulle qui glisse. */
export function TabBar({ tabs, current, onChange }) {
  const index = Math.max(0, tabs.findIndex((t) => t.id === current));
  return (
    <nav className="tabs" aria-label="Menu">
      <div className="tabs-in" role="tablist">
        <span
          className="tab-ind"
          aria-hidden="true"
          style={{ width: `calc(100% / ${tabs.length})`, transform: `translateX(${index * 100}%)` }}
        />
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className="tab"
            role="tab"
            type="button"
            aria-selected={tab.id === current}
            aria-controls={`tab-${tab.id}`}
            onClick={() => tab.id !== current && onChange(tab.id)}
          >
            <span className="ic" aria-hidden="true">
              {tab.icon}
            </span>
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
