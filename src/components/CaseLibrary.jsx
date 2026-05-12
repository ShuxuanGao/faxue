import React, { useMemo, useState } from 'react';
import data from '../data/mockData.json';

const domainOptions = [
  { value: 'all', label: '全部' },
  { value: 'civil', label: '民商法' },
  { value: 'ip', label: '知识产权' }
];

const judgmentClass = {
  支持请求: 'result-success',
  部分支持: 'result-warning',
  限定支持: 'result-info',
  确认不成立: 'result-danger',
  调整价款: 'result-info'
};

// CaseLibrary supports keyword search, domain/category filters and legal detail review.
export default function CaseLibrary({ domain, setDomain }) {
  const [keyword, setKeyword] = useState('');
  const [submittedKeyword, setSubmittedKeyword] = useState('');
  const [domainFilter, setDomainFilter] = useState(domain || 'civil');
  const [category, setCategory] = useState('全部');
  const [selectedCase, setSelectedCase] = useState(null);

  const categories = useMemo(() => {
    const source = domainFilter === 'all' ? data.cases : data.cases.filter((item) => item.domainKey === domainFilter);
    return ['全部', ...Array.from(new Set(source.map((item) => item.category)))];
  }, [domainFilter]);

  const filteredCases = useMemo(() => {
    const normalized = submittedKeyword.trim().toLowerCase();

    return data.cases.filter((item) => {
      const matchDomain = domainFilter === 'all' || item.domainKey === domainFilter;
      const matchCategory = category === '全部' || item.category === category;
      const searchText = [
        item.title,
        item.summary,
        item.caseNo,
        item.court,
        item.category,
        item.disputeFocus,
        item.judgment,
        item.riskTags.join(' ')
      ].join(' ').toLowerCase();
      const matchKeyword = !normalized || searchText.includes(normalized);
      return matchDomain && matchCategory && matchKeyword;
    });
  }, [domainFilter, category, submittedKeyword]);

  const handleDomainChange = (nextDomain) => {
    setDomainFilter(nextDomain);
    setCategory('全部');
    if (nextDomain !== 'all') {
      setDomain(nextDomain);
    }
  };

  return (
    <div className="container app-container page-wrap">
      <div className="page-heading">
        <p className="eyebrow">Case Library</p>
        <h1>案例库</h1>
        <p>支持关键词检索、类别筛选、裁判结果查看与相关条文关联。</p>
      </div>

      <div className="toolbar-panel elevated-panel">
        <div className="row g-3 align-items-end">
          <div className="col-12 col-xl-5">
            <label className="form-label">关键词搜索</label>
            <div className="input-group search-group">
              <input
                className="form-control"
                value={keyword}
                onChange={(event) => setKeyword(event.target.value)}
                onKeyDown={(event) => event.key === 'Enter' && setSubmittedKeyword(keyword)}
                placeholder="输入标题、法院、案号、案由或争议焦点"
              />
              <button className="btn gradient-btn" type="button" onClick={() => setSubmittedKeyword(keyword)}>
                搜索
              </button>
            </div>
          </div>
          <div className="col-12 col-md-6 col-xl-3">
            <label className="form-label">知识域</label>
            <select className="form-select" value={domainFilter} onChange={(event) => handleDomainChange(event.target.value)}>
              {domainOptions.map((item) => (
                <option key={item.value} value={item.value}>{item.label}</option>
              ))}
            </select>
          </div>
          <div className="col-12 col-md-6 col-xl-4">
            <label className="form-label">案由类别</label>
            <select className="form-select" value={category} onChange={(event) => setCategory(event.target.value)}>
              {categories.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="result-summary">共检索到 {filteredCases.length} 条结果</div>

      <div className="row g-4">
        {filteredCases.map((item) => (
          <div className="col-12 col-lg-6" key={item.id}>
            <article className="case-card premium-card">
              <div className="case-card-top">
                <span className="badge soft-badge">{item.category}</span>
                <span className="year-pill">{item.year}</span>
              </div>
              <h2>{item.title}</h2>
              <p className="case-meta">{item.court} · {item.caseNo}</p>
              <p>{item.summary}</p>
              <div className="focus-box">
                <span>争议焦点</span>
                <strong>{item.disputeFocus}</strong>
              </div>
              <div className="case-tags">
                <strong className={`result-chip ${judgmentClass[item.judgmentType] || 'result-info'}`}>{item.judgmentType}</strong>
                {item.riskTags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <button className="btn detail-btn" type="button" onClick={() => setSelectedCase(item)}>
                查看详情
              </button>
            </article>
          </div>
        ))}
      </div>

      {filteredCases.length === 0 && <div className="empty-state">暂无匹配结果，请调整关键词或筛选条件。</div>}

      {selectedCase && (
        <div className="modal-backdrop-custom" role="dialog" aria-modal="true">
          <div className="detail-modal">
            <div className="modal-heading">
              <div>
                <span className="badge soft-badge mb-2">{selectedCase.category}</span>
                <h2>{selectedCase.title}</h2>
                <p className="text-secondary mb-0">{selectedCase.court} · {selectedCase.caseNo}</p>
              </div>
              <button className="modal-close" type="button" onClick={() => setSelectedCase(null)} aria-label="关闭">
                ×
              </button>
            </div>
            <div className="detail-grid">
              <section>
                <h3>基本案情</h3>
                <p>{selectedCase.summary}</p>
              </section>
              <section>
                <h3>争议焦点</h3>
                <p>{selectedCase.disputeFocus}</p>
              </section>
              <section>
                <h3>裁判观点</h3>
                <p>{selectedCase.judgment}</p>
              </section>
              <section>
                <h3>风险提示</h3>
                <div className="tag-list">
                  {selectedCase.riskTags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </section>
              <section>
                <h3>相关条文</h3>
                <ul className="article-list">
                  {selectedCase.relatedArticles.map((article) => (
                    <li key={article}>{article}</li>
                  ))}
                </ul>
              </section>
              <section>
                <h3>处理建议</h3>
                <p>{selectedCase.recommendation}</p>
              </section>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
