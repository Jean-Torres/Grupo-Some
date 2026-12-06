import React, { useState } from "react";
import {
  Building2,
  Layers,
  Briefcase,
  Users,
  ChevronDown,
  ChevronRight,
  Info,
  CheckCircle2,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { ORGANIGRAMA_DATA } from "../../data/estructuraData";
import "./OrgChartInteractive.css";

const LEVEL_ICONS = {
  1: Building2,
  2: Layers,
  3: Briefcase,
  4: Users,
};

const OrgChartInteractive = () => {
  const [selectedNode, setSelectedNode] = useState(ORGANIGRAMA_DATA);
  const [expandedIds, setExpandedIds] = useState({
    "grupo-some": true,
    "area-agrofit": true,
    "emp-avicultura": false,
    "emp-agricola": false,
    "emp-nuevos-agro": false,
  });

  const toggleExpand = (id, e) => {
    e.stopPropagation();
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const expandAll = () => {
    setExpandedIds({
      "grupo-some": true,
      "area-agrofit": true,
      "emp-avicultura": true,
      "emp-agricola": true,
      "emp-nuevos-agro": true,
    });
  };

  const collapseAll = () => {
    setExpandedIds({
      "grupo-some": true,
      "area-agrofit": false,
      "emp-avicultura": false,
      "emp-agricola": false,
      "emp-nuevos-agro": false,
    });
    setSelectedNode(ORGANIGRAMA_DATA);
  };

  const renderNode = (node) => {
    const IconComponent = LEVEL_ICONS[node.nivel] || Building2;
    const hasChildren = node.children && node.children.length > 0;
    const isExpanded = !!expandedIds[node.id];
    const isSelected = selectedNode.id === node.id;

    return (
      <div key={node.id} className={`org-branch level-${node.nivel}`}>
        <div
          role="button"
          tabIndex={0}
          aria-pressed={isSelected}
          onClick={() => setSelectedNode(node)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setSelectedNode(node);
            }
          }}
          className={`org-node-card nivel-card-${node.nivel} ${
            isSelected ? "is-selected" : ""
          }`}
        >
          <div className="org-node-header">
            <span className="org-node-icon">
              <IconComponent size={18} />
            </span>
            <span className="org-node-badge">{node.etiquetaNivel}</span>
          </div>

          <div className="org-node-body">
            <h4 className="org-node-title">{node.nombre}</h4>
          </div>

          {hasChildren && (
            <button
              type="button"
              className="org-expand-btn"
              onClick={(e) => toggleExpand(node.id, e)}
              aria-expanded={isExpanded}
              aria-label={
                isExpanded
                  ? `Contraer subniveles de ${node.nombre}`
                  : `Expandir subniveles de ${node.nombre}`
              }
            >
              <span>{isExpanded ? "Contraer" : "Ver nivel inferior"}</span>
              {isExpanded ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>
          )}
        </div>

        {hasChildren && isExpanded && (
          <div
            className={`org-children-wrapper children-level-${node.nivel + 1}`}
          >
            {node.children.map((child) => renderNode(child))}
          </div>
        )}
      </div>
    );
  };

  const SelectedIcon = LEVEL_ICONS[selectedNode.nivel] || Building2;

  return (
    <div className="org-interactive-container">
      {/* Barra superior de controles y leyenda */}
      <div className="org-toolbar">
        <div className="org-legend" aria-label="Leyenda jerárquica">
          <span className="legend-item">
            <span className="legend-dot dot-n1" /> Nivel 1: Núcleo Central
          </span>
          <span className="legend-item">
            <span className="legend-dot dot-n2" /> Nivel 2: Áreas / Ministerios
          </span>
          <span className="legend-item">
            <span className="legend-dot dot-n3" /> Nivel 3: Empresas
          </span>
          <span className="legend-item">
            <span className="legend-dot dot-n4" /> Nivel 4: Trabajadores
          </span>
        </div>

        <div className="org-controls">
          <button type="button" className="org-ctrl-btn" onClick={expandAll}>
            <Maximize2 size={15} />
            <span>Expandir todo</span>
          </button>
          <button type="button" className="org-ctrl-btn" onClick={collapseAll}>
            <Minimize2 size={15} />
            <span>Contraer</span>
          </button>
        </div>
      </div>

      {/* Nota aclaratoria de ejemplos */}
      <div className="org-disclaimer">
        <Info size={16} />
        <span>
          <strong>Nota institucional:</strong> La estructura general es el
          modelo oficial de Grupo SOME. Las áreas y unidades productivas
          mostradas (
          <em>
            Agrofit, Avicultura Zungu, Producción agrícola y Nuevos proyectos
            agroindustriales
          </em>
          ) se presentan como <strong>ejemplos ilustrativos</strong> del
          funcionamiento sectorial.
        </span>
      </div>

      {/* Área principal dividida: Árbol interactivo + Panel de información contextual */}
      <div className="org-workspace">
        <div className="org-tree-canvas">{renderNode(ORGANIGRAMA_DATA)}</div>

        <aside className="org-detail-panel" aria-live="polite">
          <div
            className={`detail-panel-accent accent-n${selectedNode.nivel}`}
          />
          <div className="detail-panel-top">
            <div className="detail-icon-box">
              <SelectedIcon size={22} />
            </div>
            <div>
              <span className="detail-level-tag">
                Nivel {selectedNode.nivel} · {selectedNode.etiquetaNivel}
              </span>
              <h3 className="detail-title">{selectedNode.nombre}</h3>
            </div>
          </div>

          <p className="detail-summary">{selectedNode.resumen}</p>

          <div className="detail-functions">
            <h4>Rol y alcance en el sistema:</h4>
            <ul>
              {selectedNode.funciones.map((func, idx) => (
                <li key={idx}>
                  <CheckCircle2 size={16} className="detail-check" />
                  <span>{func}</span>
                </li>
              ))}
            </ul>
          </div>

          {selectedNode.esEjemplo && (
            <div className="detail-example-note">
              Elemento de referencia ilustrativa dentro de la arquitectura
              organizacional de Grupo SOME.
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};

export default OrgChartInteractive;
