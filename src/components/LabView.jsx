import React, { useState } from 'react';
import { AlertTriangle, Check, Copy, CheckCircle2, Terminal } from 'lucide-react';
import { LAB_COMMANDS } from '../utils/labCommands.js';

export default function LabView({ lab, isCompleted, onToggleComplete }) {
  const [copiedId, setCopiedId] = useState(null);

  if (!lab) {
    return null;
  }

  const commands = LAB_COMMANDS[lab.id] ?? [];

  async function handleCopyCommand(cmdId, commandText) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(commandText);
      } else {
        const helper = document.createElement('textarea');
        helper.value = commandText;
        helper.setAttribute('readonly', '');
        helper.style.position = 'absolute';
        helper.style.left = '-9999px';
        document.body.appendChild(helper);
        helper.select();
        document.execCommand('copy');
        document.body.removeChild(helper);
      }
      setCopiedId(cmdId);
      setTimeout(() => {
        setCopiedId((current) => (current === cmdId ? null : current));
      }, 1800);
    } catch {
      setCopiedId(null);
    }
  }

  return (
    <div className="lab-editorial">
      <div className="lab-header-meta">
        <div>
          <span className="eyebrow-code">PRÁCTICA GUIADA</span>
          <h3 className="lab-title">{lab.title}</h3>
        </div>
        <span className={`status-chip ${isCompleted ? 'is-accent' : ''}`}>
          <Terminal size={13} strokeWidth={1.65} />
          {lab.tool}
        </span>
      </div>

      <div className="ethical-plaque" role="note">
        <AlertTriangle size={18} strokeWidth={1.65} />
        <div>
          <strong>Alcance autorizado:</strong> {lab.ethicalWarning}
        </div>
      </div>

      <div className="lab-block">
        <h4>Objetivo</h4>
        <p>{lab.objective}</p>
      </div>

      <div className="lab-block">
        <h4>Requisitos previos</h4>
        <ul className="lab-list">
          {lab.prerequisites.map((req, idx) => (
            <li key={idx}>{req}</li>
          ))}
        </ul>
      </div>

      <div className="lab-block">
        <h4>Procedimiento paso a paso</h4>
        <ol className="lab-steps-list">
          {lab.steps.map((step, idx) => (
            <li key={idx} className="lab-step-row">
              <span className="lab-step-num">{String(idx + 1).padStart(2, '0')}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {commands.length > 0 && (
        <div className="lab-block">
          <h4>Comandos de referencia en terminal</h4>
          <div className="terminal-stack">
            {commands.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <div key={item.id} className="terminal-block">
                  <div className="terminal-bar">
                    <span className="terminal-label">{item.label}</span>
                    <button
                      type="button"
                      className="btn btn-sm btn-ghost"
                      onClick={() => handleCopyCommand(item.id, item.command)}
                    >
                      {isCopied ? (
                        <>
                          <Check size={13} strokeWidth={2} style={{ color: 'var(--accent)' }} />
                          <span style={{ color: 'var(--accent)' }}>Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} strokeWidth={1.65} />
                          <span>Copiar</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div className="terminal-code-row">
                    <span className="terminal-prompt">lab@cyberpath:~$</span>
                    <code className="terminal-cmd">{item.command}</code>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="lab-block">
        <h4>Resultado esperado</h4>
        <p>{lab.expectedResult}</p>
      </div>

      <div className="lab-footer-cta">
        <span className="eyebrow-meta">
          {isCompleted
            ? 'Este laboratorio ya suma su punto en la fase.'
            : 'Al terminar la práctica, márcala como completada.'}
        </span>

        <button
          type="button"
          className={`btn ${isCompleted ? '' : 'btn-primary'}`}
          onClick={() => onToggleComplete(lab.id)}
        >
          <CheckCircle2 size={16} strokeWidth={1.65} />
          {isCompleted ? 'Laboratorio completado (desmarcar)' : 'Marcar laboratorio como completado'}
        </button>
      </div>
    </div>
  );
}
