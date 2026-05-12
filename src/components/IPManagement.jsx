import React, { useMemo, useState } from 'react';
import data from '../data/mockData.json';

const defaultForm = {
  name: '',
  owner: '',
  type: '专利',
  regNo: '',
  date: '',
  status: '审查中',
  field: '人工智能',
  remark: ''
};

const typeOptions = ['专利', '商标', '著作权', '软件著作权'];
const statusOptions = ['审查中', '已授权', '已登记', '异议中', '待补正', '已驳回'];
const fieldOptions = ['人工智能', '数字文创', '法律科技', '数据安全', '电商平台', '教育软件'];

const countBy = (records, values, field) => values.map((value) => ({
  label: value,
  value: records.filter((item) => item[field] === value).length
}));

// IPManagement keeps the asset ledger interactive and recalculates dashboard statistics after each entry.
export default function IPManagement() {
  const [form, setForm] = useState(defaultForm);
  const [records, setRecords] = useState(data.ipAssets);

  const typeStats = useMemo(() => countBy(records, typeOptions, 'type'), [records]);
  const statusStats = useMemo(() => countBy(records, statusOptions, 'status'), [records]);
  const fieldStats = useMemo(() => countBy(records, fieldOptions, 'field'), [records]);
  const yearStats = useMemo(() => {
    return [2020, 2021, 2022, 2023, 2024, 2025].map((year) => ({
      label: `${year}`,
      value: records.filter((item) => item.date.startsWith(`${year}`)).length
    }));
  }, [records]);

  const handleChange = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.owner.trim() || !form.regNo.trim() || !form.date) {
      return;
    }

    setRecords((current) => [{ id: Date.now(), ...form }, ...current]);
    setForm(defaultForm);
  };

  return (
    <div className="container app-container page-wrap">
      <div className="page-heading">
        <p className="eyebrow">IP Management</p>
        <h1>知识产权管理</h1>
        <p>登记、跟踪和管理专利、商标、著作权及软件著作权资产，支持状态监测与分类统计。</p>
      </div>

      <div className="row g-4">
        <div className="col-12 col-xl-4">
          <form className="form-panel elevated-panel form-zone" onSubmit={handleSubmit}>
            <h2>资产登记</h2>
            <p className="panel-hint">完善权利基础信息，便于后续进行状态跟踪和分类统计。</p>
            <label className="form-label">权利名称</label>
            <input className="form-control" value={form.name} onChange={(event) => handleChange('name', event.target.value)} placeholder="输入权利名称" />
            <label className="form-label mt-3">权利人 / 申请人</label>
            <input className="form-control" value={form.owner} onChange={(event) => handleChange('owner', event.target.value)} placeholder="输入权利人或申请人" />
            <label className="form-label mt-3">权利类型</label>
            <select className="form-select" value={form.type} onChange={(event) => handleChange('type', event.target.value)}>
              {typeOptions.map((item) => <option key={item}>{item}</option>)}
            </select>
            <label className="form-label mt-3">申请号 / 登记号</label>
            <input className="form-control" value={form.regNo} onChange={(event) => handleChange('regNo', event.target.value)} placeholder="输入编号" />
            <label className="form-label mt-3">申请日期</label>
            <input className="form-control" type="date" value={form.date} onChange={(event) => handleChange('date', event.target.value)} />
            <label className="form-label mt-3">当前状态</label>
            <select className="form-select" value={form.status} onChange={(event) => handleChange('status', event.target.value)}>
              {statusOptions.map((item) => <option key={item}>{item}</option>)}
            </select>
            <label className="form-label mt-3">业务领域</label>
            <select className="form-select" value={form.field} onChange={(event) => handleChange('field', event.target.value)}>
              {fieldOptions.map((item) => <option key={item}>{item}</option>)}
            </select>
            <label className="form-label mt-3">备注</label>
            <textarea className="form-control" rows="3" value={form.remark} onChange={(event) => handleChange('remark', event.target.value)} placeholder="输入资产说明或管理要点" />
            <button className="btn gradient-btn pulse-click w-100 mt-4" type="submit">
              添加资产
            </button>
          </form>
        </div>

        <div className="col-12 col-xl-8">
          <section className="table-panel elevated-panel">
            <h2>资产台账</h2>
            <div className="table-responsive ledger-table-wrap">
              <table className="table modern-table align-middle">
                <thead>
                  <tr>
                    <th>权利名称</th>
                    <th>权利人</th>
                    <th>类型</th>
                    <th>编号</th>
                    <th>申请/登记日期</th>
                    <th>状态</th>
                    <th>业务领域</th>
                  </tr>
                </thead>
                <tbody>
                  {records.map((record) => (
                    <tr key={record.id}>
                      <td>{record.name}</td>
                      <td>{record.owner}</td>
                      <td>{record.type}</td>
                      <td>{record.regNo}</td>
                      <td>{record.date}</td>
                      <td><span className="status-pill">{record.status}</span></td>
                      <td>{record.field}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>

      <div className="dashboard-grid mt-4">
        <StatBar title="类型分布" data={typeStats} />
        <StatBar title="状态分布" data={statusStats} variant="green" />
        <StatBar title="业务领域分布" data={fieldStats} variant="cyan" />
        <TrendChart title="年度申请趋势" data={yearStats} />
      </div>
    </div>
  );
}

function StatBar({ title, data, variant = 'blue' }) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <section className="chart-panel elevated-panel">
      <h2>{title}</h2>
      <div className="bar-chart">
        {data.map((item) => (
          <div className="bar-row" key={item.label}>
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

function TrendChart({ title, data }) {
  const max = Math.max(...data.map((item) => item.value), 1);

  return (
    <section className="chart-panel elevated-panel">
      <h2>{title}</h2>
      <div className="axis-chart">
        {data.map((item) => (
          <div className="axis-column" key={item.label}>
            <span style={{ height: `${Math.max((item.value / max) * 100, 8)}%` }} />
            <small>{item.label}</small>
          </div>
        ))}
      </div>
      <p className="chart-note">按申请日期统计，展示 2020-2025 年资产新增趋势。</p>
    </section>
  );
}
