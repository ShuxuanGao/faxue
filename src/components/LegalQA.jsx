import React, { useState } from 'react';
import data from '../data/mockData.json';

const pickKnowledge = (question) => {
  const hit = Object.keys(data.qaKnowledge).find((key) => key !== 'default' && question.includes(key));
  return data.qaKnowledge[hit] || data.qaKnowledge.default;
};

// LegalQA extracts a question summary and renders structured legal analysis.
export default function LegalQA() {
  const [question, setQuestion] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([
    '专利侵权如何判断？',
    '合同违约后如何主张损失赔偿？'
  ]);

  const handleSubmit = () => {
    if (!question.trim()) {
      return;
    }

    setLoading(true);
    setResult(null);

    window.setTimeout(() => {
      const knowledge = pickKnowledge(question);
      const nextResult = {
        summary: question.length > 44 ? `${question.slice(0, 44)}...` : question,
        ...knowledge
      };
      setResult(nextResult);
      setHistory((current) => [question, ...current.filter((item) => item !== question)].slice(0, 5));
      setLoading(false);
    }, 850);
  };

  return (
    <div className="container app-container page-wrap">
      <div className="page-heading">
        <p className="eyebrow">Legal QA</p>
        <h1>法律问答</h1>
        <p>输入法律问题，系统将结合案例库、条文知识与风险规则生成分析意见。</p>
      </div>

      <div className="qa-layout">
        <section className="qa-panel elevated-panel">
          <label className="form-label">问题描述</label>
          <textarea
            className="form-control qa-textarea"
            rows="7"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            placeholder="例如：合同违约后如何主张损失赔偿？商标近似是否构成侵权？"
          />
          <button className="btn gradient-btn pulse-click mt-3" type="button" onClick={handleSubmit} disabled={loading || !question.trim()}>
            提交分析
          </button>
        </section>

        <aside className="history-panel elevated-panel compact-history">
          <h2>问答历史</h2>
          <div className="history-list">
            {history.map((item) => (
              <button
                className="history-item"
                type="button"
                key={item}
                onClick={() => {
                  setQuestion(item);
                  setResult(null);
                }}
              >
                <strong>{item}</strong>
              </button>
            ))}
          </div>
        </aside>
      </div>

      <section className="answer-panel elevated-panel qa-result-panel">
        <h2>分析结果</h2>
        {loading && (
          <div className="loading-line">
            <span className="spinner-border spinner-border-sm" aria-hidden="true" />
            <span className="blink-text">正在提取事实要素、关联法律依据与相似案例……</span>
          </div>
        )}
        {!loading && !result && <p className="text-secondary">提交问题后，分析结果将在此呈现。</p>}
        {!loading && result && (
          <div className="analysis-grid">
            <section>
              <h3>问题摘要</h3>
              <p>{result.summary}</p>
            </section>
            <section>
              <h3>关键事实</h3>
              <ul>{result.keyFacts.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section className="analysis-wide">
              <h3>法律分析</h3>
              <p>{result.analysis}</p>
            </section>
            <section>
              <h3>相关法条</h3>
              <ul>{result.articles.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section>
              <h3>相似案例</h3>
              <ul>{result.similarCases.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>
            <section>
              <h3>风险提示</h3>
              <div className="tag-list">{result.risks.map((item) => <span key={item}>{item}</span>)}</div>
            </section>
            <section>
              <h3>处理建议</h3>
              <p>{result.recommendation}</p>
            </section>
          </div>
        )}
      </section>
    </div>
  );
}
