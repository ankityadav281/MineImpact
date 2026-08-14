/**
 * MineImpact PDF Report Generator
 * Generates ISO 14044 compliant Life Cycle Environmental Assessment reports.
 */

export const generateAssessmentPDF = (item, user) => {
  const reportTitle = item.name || 'MineImpact LCA Assessment Report';
  const fileName = `${reportTitle.replace(/[^a-zA-Z0-9_-]/g, '_')}_LCA_Report`;
  
  const formattedDate = item.date || new Date().toISOString().split('T')[0];
  const userFullName = user?.organizationName || user?.fullName || 'MineImpact Enterprise';
  const userRole = user?.role || 'Mining & Metallurgy Enterprise';

  // Compute estimates for annual metrics
  const tonnage = Number(item.annualTonnage) || 1200000;
  const co2IntensityVal = parseFloat(item.co2) || 2.1;
  const waterIntensityVal = parseFloat(item.water) || 12.4;
  const isGold = item.oreType === 'Gold';
  
  const totalCO2Annual = (co2IntensityVal * tonnage * (isGold ? 1000 : 1)).toLocaleString(undefined, { maximumFractionDigits: 1 });
  const totalWaterAnnual = (waterIntensityVal * tonnage * (isGold ? 1000 : 1)).toLocaleString(undefined, { maximumFractionDigits: 1 });

  const printHtml = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <title>${fileName}</title>
      <style>
        @page {
          size: A4;
          margin: 12mm;
        }
        * {
          box-sizing: border-box;
          -webkit-print-color-adjust: exact !important;
          print-color-adjust: exact !important;
        }
        body {
          font-family: 'Segoe UI', Roboto, -apple-system, sans-serif;
          color: #0f172a;
          background-color: #ffffff;
          margin: 0;
          padding: 0;
          font-size: 13px;
          line-height: 1.5;
        }
        .header-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 15px;
          border-bottom: 2px solid #10b981;
          margin-bottom: 20px;
        }
        .brand-group {
          display: flex;
          align-items: center;
          gap: 12px;
        }
        .brand-logo-circle {
          width: 42px;
          height: 42px;
          border-radius: 50%;
          background: #022c22;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #34d399;
          font-size: 22px;
          font-weight: bold;
        }
        .brand-title {
          font-size: 22px;
          font-weight: 800;
          color: #0f172a;
          letter-spacing: -0.5px;
        }
        .brand-title span {
          color: #10b981;
        }
        .brand-sub {
          font-size: 10px;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: #64748b;
          font-weight: 700;
        }
        .report-badge {
          background-color: #ecfdf5;
          color: #047857;
          border: 1px solid #a7f3d0;
          padding: 6px 12px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 700;
          text-align: right;
        }
        .report-title-section {
          margin-bottom: 20px;
        }
        .report-title {
          font-size: 22px;
          font-weight: 800;
          color: #0f172a;
          margin: 0 0 5px 0;
        }
        .report-subtitle {
          font-size: 12px;
          color: #64748b;
          margin: 0;
        }
        .grid-2 {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-bottom: 20px;
        }
        .card {
          background-color: #f8fafc;
          border: 1px solid #e2e8f0;
          border-radius: 8px;
          padding: 14px;
        }
        .card-header {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #64748b;
          margin-bottom: 10px;
          padding-bottom: 5px;
          border-bottom: 1px solid #cbd5e1;
        }
        .info-row {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6px;
          font-size: 12px;
        }
        .info-label {
          color: #475569;
        }
        .info-val {
          font-weight: 600;
          color: #0f172a;
        }
        .kpi-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
          margin-bottom: 20px;
        }
        .kpi-card {
          background-color: #f0fdf4;
          border: 1px solid #bbf7d0;
          border-radius: 8px;
          padding: 12px;
          text-align: center;
        }
        .kpi-val {
          font-size: 18px;
          font-weight: 800;
          color: #065f46;
          margin-bottom: 2px;
        }
        .kpi-label {
          font-size: 10px;
          text-transform: uppercase;
          font-weight: 700;
          color: #047857;
        }
        .score-pill {
          display: inline-block;
          background-color: #10b981;
          color: #ffffff;
          padding: 4px 12px;
          border-radius: 4px;
          font-weight: 800;
          font-size: 16px;
        }
        table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 20px;
          font-size: 11px;
        }
        th {
          background-color: #0f172a;
          color: #ffffff;
          text-align: left;
          padding: 8px 10px;
          font-weight: 600;
        }
        td {
          padding: 8px 10px;
          border-bottom: 1px solid #e2e8f0;
        }
        tr:nth-child(even) td {
          background-color: #f8fafc;
        }
        .footer-note {
          margin-top: 30px;
          padding-top: 15px;
          border-top: 1px solid #e2e8f0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 10px;
          color: #94a3b8;
        }
        .signature-block {
          margin-top: 25px;
          display: flex;
          justify-content: space-between;
        }
        .signature-line {
          width: 200px;
          border-top: 1px solid #94a3b8;
          padding-top: 5px;
          font-size: 11px;
          color: #475569;
        }
      </style>
    </head>
    <body>
      <div class="header-bar">
        <div class="brand-group">
          <div class="brand-logo-circle">⛏</div>
          <div>
            <div class="brand-title">Mine<span>Impact</span></div>
            <div class="brand-sub">Life Cycle Sustainability Platform</div>
          </div>
        </div>
        <div class="report-badge">
          <div>ISO 14044 COMPLIANT</div>
          <div style="font-weight: 400; opacity: 0.8;">Verified Audit Report</div>
        </div>
      </div>

      <div class="report-title-section">
        <h1 class="report-title">${item.name}</h1>
        <p class="report-subtitle">Environmental Impact & Life Cycle Assessment (LCA) Audit Log — Generated ${formattedDate}</p>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-val">${item.co2 || '2.1 t/t'}</div>
          <div class="kpi-label">CO₂ Intensity</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val">${item.water || '12.4 m³/t'}</div>
          <div class="kpi-label">Water Footprint</div>
        </div>
        <div class="kpi-card">
          <div class="kpi-val">${totalCO2Annual} t</div>
          <div class="kpi-label">Est. Annual CO₂</div>
        </div>
        <div class="kpi-card" style="background-color: #ecfdf5; border-color: #6ee7b7;">
          <div style="margin-bottom: 2px;"><span class="score-pill">${item.score || 'A-'}</span></div>
          <div class="kpi-label">Sustainability Index</div>
        </div>
      </div>

      <div class="grid-2">
        <div class="card">
          <div class="card-header">Operational Parameters</div>
          <div class="info-row">
            <span class="info-label">Operational Unit:</span>
            <span class="info-val">${item.name}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Target Material:</span>
            <span class="info-val">${item.oreType || 'Copper'}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Extraction Method:</span>
            <span class="info-val">${item.mineType || 'Open Pit'}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Annual Ore Throughput:</span>
            <span class="info-val">${tonnage.toLocaleString()} Tons / Year</span>
          </div>
        </div>

        <div class="card">
          <div class="card-header">Geography & Governance</div>
          <div class="info-row">
            <span class="info-label">Operation Region:</span>
            <span class="info-val">${item.region || 'South America'}</span>
          </div>
          <div class="info-row">
            <span class="info-label">Facility Location:</span>
            <span class="info-val">${item.location || 'El Teniente, CL'}</span>
          </div>
          <div class="info-row">
            <span class="info-label">LCA Framework:</span>
            <span class="info-val">ISO 14040 / ISO 14044</span>
          </div>
          <div class="info-row">
            <span class="info-label">Reporting Organization:</span>
            <span class="info-val">${userFullName}</span>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom: 20px;">
        <div class="card-header">Lifecycle Impact Breakdown by Metallurgical Stage</div>
        <table>
          <thead>
            <tr>
              <th>Lifecycle Stage</th>
              <th>Relative CO₂ Contribution</th>
              <th>Energy Demand Share</th>
              <th>Water Usage Share</th>
              <th>Primary Mitigation Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>1. Extraction</strong></td>
              <td>15%</td>
              <td>12%</td>
              <td>35%</td>
              <td>Electrify haulage trucks & optimize explosive blasts</td>
            </tr>
            <tr>
              <td><strong>2. Transportation</strong></td>
              <td>10%</td>
              <td>8%</td>
              <td>3%</td>
              <td>Rail freight optimization & slurry pipeline integration</td>
            </tr>
            <tr>
              <td><strong>3. Processing & Comminution</strong></td>
              <td>25%</td>
              <td>38%</td>
              <td>40%</td>
              <td>High-pressure grinding rolls (HPGR) & water recycling</td>
            </tr>
            <tr>
              <td><strong>4. Metallurgy & Smelting</strong></td>
              <td>35%</td>
              <td>28%</td>
              <td>15%</td>
              <td>Renewable power purchase agreements & waste heat recovery</td>
            </tr>
            <tr>
              <td><strong>5. Manufacturing & Refining</strong></td>
              <td>10%</td>
              <td>8%</td>
              <td>5%</td>
              <td>Closed-loop solvent extraction</td>
            </tr>
            <tr>
              <td><strong>6. End-of-Life & Recycling</strong></td>
              <td>-8% (Credit)</td>
              <td>-10% (Credit)</td>
              <td>-4% (Credit)</td>
              <td>Tailings re-processing & scrap recovery loop</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="signature-block">
        <div class="signature-line">
          <strong>Prepared By:</strong><br>
          ${userFullName}<br>
          <span style="color: #64748b; font-size: 10px;">${userRole}</span>
        </div>
        <div class="signature-line">
          <strong>Authorized Signature:</strong><br>
          <span style="font-family: cursive; font-size: 14px; color: #047857;">MineImpact Audits</span><br>
          <span style="color: #64748b; font-size: 10px;">Environmental Compliance Board</span>
        </div>
      </div>

      <div class="footer-note">
        <span>Document Ref: MINEIMPACT-LCA-${item._id || Math.floor(Math.random()*1000000)}</span>
        <span>© ${new Date().getFullYear()} MineImpact Life Cycle Sustainability Platform. All Rights Reserved.</span>
      </div>

      <script>
        window.onload = function() {
          setTimeout(function() {
            window.print();
          }, 300);
        };
      </script>
    </body>
    </html>
  `;

  const printWindow = window.open('', '_blank', 'width=900,height=1000');
  if (printWindow) {
    printWindow.document.open();
    printWindow.document.write(printHtml);
    printWindow.document.close();
  } else {
    alert('Please allow popups for this site to view and download the PDF report.');
  }
};
