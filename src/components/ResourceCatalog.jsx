import React, { useState } from 'react';
import { BookOpen, ExternalLink, Info } from 'lucide-react';

export default function ResourceCatalog({ resources, categories }) {
  const [selectedCategory, setSelectedCategory] = useState(categories[0] ?? 'Todos');

  const filteredResources =
    selectedCategory === 'Todos'
      ? resources
      : resources.filter((item) => item.category === selectedCategory);

  return (
    <section className="section-block" aria-labelledby="catalog-heading">
      <div className="section-heading">
        <h2 id="catalog-heading">
          <BookOpen size={20} />
          Catálogo de Cursos y Herramientas
        </h2>
        <p>Selección curada (1 herramienta por necesidad, gratuita o accesible).</p>
      </div>

      <div className="filter-bar" role="group" aria-label="Filtrar recursos por categoría">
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
          <article key={resource.id} className="resource-card">
            <div className="resource-top">
              <h3>{resource.title}</h3>
              <div className="resource-badges">
                <span className="pill pill-accent">{resource.category}</span>
                <span className="pill pill-success">{resource.cost}</span>
                <span className="pill">{resource.language}</span>
                <span className="pill">{resource.phases.join(' · ')}</span>
              </div>
              <p className="resource-desc">{resource.description}</p>
              {resource.tip && (
                <div className="resource-tip">
                  <Info size={14} style={{ verticalAlign: 'text-bottom', marginRight: '0.35rem' }} />
                  {resource.tip}
                </div>
              )}
            </div>

            <a
              href={resource.url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm"
            >
              <ExternalLink size={15} />
              Abrir sitio oficial
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
