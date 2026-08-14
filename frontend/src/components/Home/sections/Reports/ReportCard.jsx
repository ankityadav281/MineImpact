import { FileText } from 'lucide-react';
import './ReportCard.css';

export default function ReportCard({ report, isSelected, generating, onSelect }) {
  const cardStateClass = isSelected ? 'selected' : 'unselected';
  const cursorClass = generating ? 'disabled' : 'enabled';
  const iconStateClass = isSelected ? 'selected' : 'unselected';

  return (
    <div
      onClick={() => {
        if (!generating) {
          onSelect(report.id);
        }
      }}
      className={`report-card ${cardStateClass} ${cursorClass}`}
    >
      <div className={`report-card-icon-wrapper ${iconStateClass}`}>
        <FileText size={20} />
      </div>

      <div className="report-card-content">
        <div className="report-card-title-row">
          <h4 className="report-card-title">
            {report.title}
          </h4>
          <span className="report-card-code">
            {report.code}
          </span>
        </div>
        <p className="report-card-desc">
          {report.desc}
        </p>
      </div>
    </div>
  );
}
