import React from 'react';
import data from '../data/mockData.json';

const moduleCards = [
  {
    key: 'cases',
    title: '案例库',
    desc: '检索典型案例，查看裁判摘要、争议焦点、裁判结果与相关条文。',
    stat: '3 层检索体系',
    icon: '§'
  },
  {
    key: 'qa',
    title: '法律问答',
    desc: '输入法律问题，系统根据知识库生成分析意见与风险提示。',
    stat: '条文关联分析',
    icon: '?'
  },
  {
    key: 'ip',
    title: '知识产权管理',
    desc: '登记、跟踪和管理专利、商标、著作权及软件著作权资产。',
    stat: '4 类知识产权资产',
    icon: 'IP'
  },
  {
    key: 'visualization',
    title: '数据可视化',
    desc: '查看案件类型分布、资产状态变化、年度申请趋势与高频风险点。',
    stat: '12 类案由标签',
    icon: '↗'
  }
];

const capabilityCards = ['案例要素识别', '条文关联分析', '争议焦点提取', '风险等级评估'];

// Home presents the product dashboard, domain switcher and primary module entry points.
export default function Home({ domain, setDomain, onNavigate }) {
  const currentDomainLabel = domain === 'civil' ? '民商法' : '知识产权';

  return (
    <div className="page-wrap home-page">
      <section className="hero-band">
        <div className="container app-container">
          <div id="lawBanner" className="carousel slide premium-carousel" data-bs-ride="carousel">
            <div className="carousel-indicators">
              {data.banners.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  data-bs-target="#lawBanner"
                  data-bs-slide-to={index}
                  className={index === 0 ? 'active' : ''}
                  aria-label={`第 ${index + 1} 张`}
                />
              ))}
            </div>
            <div className="carousel-inner">
              {data.banners.map((banner, index) => (
                <div key={banner.title} className={`carousel-item ${index === 0 ? 'active' : ''}`}>
                  <div className="banner-panel" style={{ '--banner-image': `url(${banner.image})` }}>
                    <div className="banner-copy">
                      <span className="banner-tag">{banner.tag}</span>
                      <h1>{banner.title}</h1>
                      <p>{banner.subtitle}</p>
                    </div>
                    <div className="hero-capabilities" aria-label="平台能力">
                      {capabilityCards.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="container app-container section-block">
        <div className="dashboard-heading">
          <div>
            <p className="eyebrow">Dashboard</p>
            <h2 className="section-title">{currentDomainLabel} 智能工作台</h2>
          </div>
          <div className="segmented-control animated-switch" role="group" aria-label="模块切换">
            <button type="button" className={domain === 'civil' ? 'active' : ''} onClick={() => setDomain('civil')}>
              民商法
            </button>
            <button type="button" className={domain === 'ip' ? 'active' : ''} onClick={() => setDomain('ip')}>
              知识产权
            </button>
          </div>
        </div>

        <div className="row g-4">
          {moduleCards.map((card) => (
            <div className="col-12 col-md-6 col-xl-3" key={card.key}>
              <button className="module-card premium-card" type="button" onClick={() => onNavigate(card.key)}>
                <span className="module-icon">{card.icon}</span>
                <span className="module-stat">{card.stat}</span>
                <strong>{card.title}</strong>
                <span>{card.desc}</span>
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="container app-container">
        <div className="news-ticker">
          <span className="news-label">最新公告</span>
          <div className="news-track">
            {data.announcements.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
