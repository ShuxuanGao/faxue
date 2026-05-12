import React, { useState } from 'react';
import data from '../data/mockData.json';

const years = ['2025', '2024', '2023'];

// Visualization provides cross-module analytics with year switching and animated charts.
export default function Visualization() {
  const [year, setYear] = useState('2025');
  const visualData = data.visualization.years[year];

  return (
    <div className="container app-container page-wrap">
      <div className="page-heading">
        <p className="eyebrow">Visualization</p>
        <h1>数据可视化分析</h1>
        <p>汇总案件领域、案由结构、知识产权类型、申请趋势与高频风险标签，辅助业务研判。</p>
      </div>

      <div className="visual-filter elevated-panel">
        <div>
          <label className="form-label">统计年度</label>
          <div className="segmented-control triple-switch">
            {years.map((item) => (
              <button key={item} type="button" className={year === item ? 'active' : ''} onClick={() => setYear(item)}>
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="update-grid">
        {data.visualization.recentUpdates.map((item) => (
          <article className="update-card elevated-panel" key={item.title}>
            <span>{item.title}</span>
            <strong>{item.value}</strong>
            <p>{item.desc}</p>
          </article>
        ))}
      </div>

      <div className="row g-4 mt-1" key={year}>
        <div className="col-12 col-xl-6">
          <StatChart title="案件领域分布" data={visualData.domainDistribution} />
        </div>
        <div className="col-12 col-xl-6">
          <StatChart title="民商法案由分布" data={visualData.civilReasons} variant="green" />
        </div>
        <div className="col-12 col-xl-5">
          <StatChart title="知识产权类型分布" data={visualData.ipTypes} variant="cyan" />
        </div>
        <div className="col-12 col-xl-7">
          <section className="chart-panel elevated-panel animate-in">
            <h2>年度知识产权申请趋势</h2>
            <div className="trend-chart">
              {visualData.ipTrend.map((value, index) => {
                const max = Math.max(...visualData.ipTrend);
                return (
                  <div className="trend-column" key={`${value}-${index}`}>
                    <span style={{ height: `${(value / max) * 100}%` }} />
                    <small>{index + 1}月</small>
                  </div>
                );
              })}
            </div>
            <p className="chart-note">按年度内月度新增申请量统计。</p>
          </section>
        </div>
        <div className="col-12">
          <section className="chart-panel elevated-panel animate-in">
            <h2>高频风险标签</h2>
            <div className="law-cloud">
              {visualData.riskTags.map((word, index) => (
                <span className={`cloud-word cloud-${index % 4}`} key={word}>{word}</span>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

function StatChart({ title, data, variant = 'blue' }) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <section className="chart-panel elevated-panel animate-in">
      <h2>{title}</h2>
      <div className="distribution-chart">
        {data.map((item) => (
          <div className="distribution-row" key={item.label}>
            <span>{item.label}</span>
            <div className="bar-track">
              <div className={`bar-fill ${variant}-fill`} style={{ width: `${Math.max((item.value / max) * 100, 8)}%` }} />
            </div>
            <strong>{item.value}</strong>
          </div>
        ))}
      </div>
    </section>
  );
}
