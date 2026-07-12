import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Wrench } from 'lucide-react';

const Maintenance = () => {
  const [logs, setLogs] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({ vehicle: '', description: '', cost: '' });

  const fetchData = async () => {
    try {
      const [logsRes, vehiclesRes] = await Promise.all([
        axios.get('http://localhost:5050/api/maintenance'),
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
      await axios.post('http://localhost:5050/api/maintenance', formData);
      setFormData({ vehicle: '', description: '', cost: '' });
      fetchData();
    } catch (err) {
      alert('Error logging maintenance');
    }
  };

  const handleClose = async (id) => {
    try {
      await axios.patch(`http://localhost:5050/api/maintenance/${id}/close`);
      fetchData();
    } catch (err) {
      alert('Error closing maintenance log');
    }
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
      <div>
        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Wrench size={24} color="var(--accent-primary)" /> Log Maintenance
        </h2>
        <div className="card">
          <form onSubmit={handleCreate}>
            <div className="form-group">
              <label className="form-label">Vehicle</label>
              <select className="form-input" required value={formData.vehicle} onChange={e => setFormData({...formData, vehicle: e.target.value})}>
                <option value="">Select Vehicle</option>
                {vehicles.filter(v => v.status !== 'Retired').map(v => (
                  <option key={v._id} value={v._id}>{v.registrationNumber} ({v.status})</option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Description</label>
              <input type="text" className="form-input" required value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Cost ($)</label>
              <input type="number" className="form-input" required value={formData.cost} onChange={e => setFormData({...formData, cost: e.target.value})} />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Log Maintenance</button>
          </form>
        </div>
      </div>

      <div>
        <h2 style={{ marginBottom: '1.5rem' }}>Active & Past Maintenance</h2>
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Vehicle</th>
                <th>Description</th>
                <th>Cost</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {logs.slice().reverse().map(log => (
                <tr key={log._id}>
                  <td style={{ fontWeight: 600 }}>{log.vehicle?.registrationNumber}</td>
                  <td>{log.description}</td>
                  <td>${log.cost}</td>
                  <td>{new Date(log.date).toLocaleDateString()}</td>
                  <td>
                    <span className={`badge badge-${log.status.toLowerCase().replace(' ', '')}`}>{log.status}</span>
                  </td>
                  <td>
                    {log.status === 'Active' && (
                      <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }} onClick={() => handleClose(log._id)}>Close</button>
                    )}
                  </td>
                </tr>
              ))}
              {logs.length === 0 && <tr><td colSpan="6" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No records found.</td></tr>}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Maintenance;
