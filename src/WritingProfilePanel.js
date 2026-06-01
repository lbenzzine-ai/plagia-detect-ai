import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler
);

function WritingProfilePanel({ profile }) {
  const labels = profile.submissions.map(s => s.label);
  const scores = profile.submissions.map(s => s.score);

  const chartData = {
    labels,
    datasets: [{
      label: 'Similarity %',
      data: scores,
      borderColor: '#185FA5',
      backgroundColor: 'rgba(24,95,165,0.08)',
      pointBackgroundColor: scores.map(s => s >= 70 ? '#A32D2D' : '#185FA5'),
      pointRadius: scores.map(s => s >= 70 ? 7 : 4),
      tension: 0.35,
      fill: true,
    }]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: ctx => ctx.raw + '% similarity'
        }
      }
    },
    scales: {
      y: {
        min: 0,
        max: 100,
        ticks: {
          font: { size: 10 },
          callback: v => v + '%'
        },
        grid: { color: 'rgba(128,128,128,0.1)' }
      },
      x: {
        ticks: { font: { size: 10 } },
        grid: { display: false }
      }
    }
  };

  return (
    <div className="panel">
      <p className="panel-title">Writing Profile · Longitudinal</p>

      <div className="student-meta">
        <strong>{profile.submissions.length} submissions tracked</strong>
        <span className="ai-badge"> · AI-built</span>
      </div>

      <div className="chart-wrap">
        <Line data={chartData} options={options} />
      </div>

      <div className="chart-note">
        Similarity score per assignment over time.{' '}
        <span className="outlier-note">Essay 3 is a statistical outlier.</span>
      </div>

      <div className="drift-section">
        <div className="drift-title">
          Style drift indicators <span className="ai-badge">AI-flagged</span>
        </div>
        {profile.driftIndicators.map(indicator => (
          <div key={indicator.label} className="bar-row">
            <span className="bar-label-text">{indicator.label}</span>
            <div className="bar-track">
              <div
                className={`bar-fill ${indicator.delta >= 70 ? 'high' : indicator.delta >= 40 ? 'mid' : 'low'}`}
                style={{ width: `${indicator.delta}%` }}
              />
            </div>
            <span className={`bar-pct ${indicator.delta >= 70 ? 'high' : indicator.delta >= 40 ? 'mid' : 'low'}`}>
              +{indicator.delta}%
            </span>
          </div>
        ))}
      </div>

      <div className="ai-box" style={{ fontSize: '0.78rem' }}>
        <div className="ai-label">AI pattern note</div>
        Style drift in sentence length and vocabulary is consistent with AI-assisted writing.
        This is not proof — it is a signal for instructor review.
      </div>
    </div>
  );
}

export default WritingProfilePanel;