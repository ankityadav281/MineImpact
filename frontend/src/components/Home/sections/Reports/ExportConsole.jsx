import { Download, Loader2, CheckCircle } from 'lucide-react';
import './ExportConsole.css';

export default function ExportConsole({
  selectedReportTitle,
  selectedReportPages,
  generating,
  progress,
  success,
  onGenerateReport
}) {
  return (
    <div className="glass-panel export-console">
      <h3 className="export-console-title">
        Export Console
      </h3>

      <p className="export-console-desc">
        Select a report template from the left side and press generate to compile environmental indicators, compliance index, and recommendations.
      </p>

      {/* Selected Template Display */}
      <div className="export-console-preview-box">
        <span className="export-console-preview-label">Target Template</span>
        <h4 className="export-console-preview-title">
          {selectedReportTitle}
        </h4>
        <span className="export-console-preview-meta">
          {selectedReportPages} • PDF Vector Format
        </span>
      </div>

      {/* Generator state loader */}
      {generating && (
        <div className="export-console-loader-wrapper">
          <div className="export-console-loader-row">
            <span className="export-console-loader-status">
              <Loader2 size={14} className="animate-rotate" style={{ color: 'var(--emerald-600)' }} /> Compiling report metrics...
            </span>
            <span>{progress}%</span>
          </div>
          <div className="export-console-progress-track">
            <div className="export-console-progress-bar" style={{ width: `${progress}%` }} />
          </div>
        </div>
      )}

      {/* Success Download Alert */}
      {success && (
        <div className="export-console-alert-success">
          <CheckCircle size={20} style={{ color: 'var(--emerald-600)', flexShrink: 0 }} />
          <div>
            <p className="export-console-success-title">Compilation Succeeded</p>
            <p className="export-console-success-sub">File download started automatically.</p>
          </div>
        </div>
      )}

      <button
        onClick={onGenerateReport}
        disabled={generating}
        id="btn-generate-report"
        className="btn btn-primary export-console-btn-generate"
      >
        {generating ? 'Processing...' : 'Generate Report'} <Download size={18} />
      </button>
    </div>
  );
}
