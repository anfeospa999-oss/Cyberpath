import React, { useState } from 'react';
import { ExternalLink, Info } from 'lucide-react';

export default function ResourceCatalog({ resources, categories }) {
  const [selectedCategory, setSelectedCategory] = useState(categories[0] ?? 'Todos');

  const filteredResources =
    selectedCategory === 'Todos'
      ? resources
      : resources.filter((item) => item.category === selectedCategory);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <header className="editorial-header has-dot-grid">
        <div className="eyebrow-row">
          <span className="eyebrow-code">HERRAMIENTAS Y CURSOS</span>
          <span className="eyebrow-sep">/</span>
          <span className="eyebrow-meta">Atajo R · Selección única</span>
        </div>
        <h2 className="editorial-title">Catálogo de Recursos</h2>
        <p className="editorial-desc">
          Una sola herramienta recomendada por cada necesidad técnica, gratuita o accesible y con
          soporte para estudiar en español.
        </p>
      </header>

      <div className="filter-pills" role="group" aria-label="Filtrar recursos por categoría">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={`filter-pill ${selectedCategory === category ? 'is-active' : ''}`}
            aria-pressed={selectedCategory === category}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="resources-grid">
        {filteredResources.map((resource) => (
          <article key={resource.id} className="resource-item">
            <div>
              <h3>{resource.title}</h3>
              <div className="resource-meta-line">
                <span className="mono-tag is-accent">{resource.category}</span>
                <span className="mono-tag">{resource.cost}</span>
                <span className="mono-tag">{resource.language}</span>
                <span className="mono-tag">{resource.phases.join(' · ')}</span>
              </div>
              <p className="resource-desc">{resource.description}</p>
              {resource.tip && (
                <div className="resource-tip">
                  <Info
                    size={14}
                    strokeWidth={1.65}
                    style={{ verticalAlign: 'text-bottom', marginRight: '0.35rem', color: 'var(--accent)' }}
                  />
                  {resource.tip}
                </div>
              )}
            </div>

            <div>
              <a
                href={resource.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-sm"
              >
                <ExternalLink size={14} strokeWidth={1.65} />
                <span>Abrir sitio oficial</span>
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
