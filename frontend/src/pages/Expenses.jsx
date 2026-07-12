import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Fuel } from 'lucide-react';

const Expenses = () => {
  const [logs, setLogs] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({ vehicle: '', liters: '', cost: '' });

  const fetchData = async () => {
    try {
      const [logsRes, vehiclesRes] = await Promise.all([
        axios.get('http://localhost:5050/api/expenses'),
        axios.get('http://localhost:5050/api/vehicles')
      ]);
      setLogs(logsRes.data);
      setVehicles(vehiclesRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5050/api/expenses', formData);
      setFormData({ vehicle: '', liters: '', cost: '' });
      fetchData();
    } catch (err) {
      alert('Error logging fuel');
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
      <div>
        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Fuel size={24} color="var(--accent-primary)" /> Log Fuel Expense
        </h2>
        <div className="card">
          <form onSubmit={handleCreate}>
            <div className="form-group">
              <label className="form-label">Vehicle</label>
              <select className="form-input" required value={formData.vehicle} onChange={e => setFormData({...formData, vehicle: e.target.value})}>
                <option value="">Select Vehicle</option>
                {vehicles.map(v => (
                  <option key={v._id} value={v._id}>{v.registrationNumber}</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Liters</label>
              <input type="number" step="0.1" className="form-input" required value={formData.liters} onChange={e => setFormData({...formData, liters: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Total Cost ($)</label>
              <input type="number" step="0.01" className="form-input" required value={formData.cost} onChange={e => setFormData({...formData, cost: e.target.value})} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Log Fuel</button>
          </form>
        </div>
      </div>

      <div>
        <h2 style={{ marginBottom: '1.5rem' }}>Fuel Logs</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Liters</th>
                <th>Cost</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {logs.slice().reverse().map(log => (
                <tr key={log._id}>
                  <td style={{ fontWeight: 600 }}>{log.vehicle?.registrationNumber}</td>
                  <td>{log.liters} L</td>
                  <td>${log.cost}</td>
                  <td>{new Date(log.date).toLocaleDateString()}</td>
                </tr>
              ))}
              {logs.length === 0 && <tr><td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No logs found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Expenses;
