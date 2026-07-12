import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ShieldAlert, Users, AlertTriangle } from 'lucide-react';

const SafetyDashboard = () => {
  const [drivers, setDrivers] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dRes, vRes] = await Promise.all([
          axios.get('http://localhost:5050/api/drivers'),
          axios.get('http://localhost:5050/api/vehicles')
        ]);
        setDrivers(dRes.data);
        setVehicles(vRes.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const suspendedDrivers = drivers.filter(d => d.status === 'Suspended');
  const lowScoreDrivers = drivers.filter(d => d.safetyScore < 80 && d.status !== 'Suspended');
  const inShopVehicles = vehicles.filter(v => v.status === 'In Shop');

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Safety & Compliance Overview</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="card" style={{ borderLeft: '4px solid var(--danger)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 600 }}>SUSPENDED DRIVERS</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>{suspendedDrivers.length}</div>
            </div>
            <ShieldAlert color="var(--danger)" size={32} opacity={0.8} />
          </div>
        </div>
        
        <div className="card" style={{ borderLeft: '4px solid var(--warning)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 600 }}>AT-RISK DRIVERS (Score &lt; 80)</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>{lowScoreDrivers.length}</div>
            </div>
            <Users color="var(--warning)" size={32} opacity={0.8} />
          </div>
        </div>
        
        <div className="card" style={{ borderLeft: '4px solid var(--status-inshop)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 600 }}>VEHICLES IN MAINTENANCE</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>{inShopVehicles.length}</div>
            </div>
            <AlertTriangle color="var(--status-inshop)" size={32} opacity={0.8} />
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
        <div className="card">
          <h3 style={{ marginBottom: '1.5rem' }}>Action Required: Drivers</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>License</th>
                  <th>Score</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {[...suspendedDrivers, ...lowScoreDrivers].map(d => (
                  <tr key={d._id}>
                    <td style={{ fontWeight: 600 }}>{d.name}</td>
                    <td>{d.licenseNumber}</td>
                    <td><span style={{ color: d.safetyScore < 80 ? 'var(--danger)' : 'inherit', fontWeight: 'bold' }}>{d.safetyScore}</span></td>
                    <td><span className={`badge badge-${d.status.toLowerCase().replace(' ', '')}`}>{d.status}</span></td>
                  </tr>
                ))}
                {suspendedDrivers.length === 0 && lowScoreDrivers.length === 0 && (
                  <tr><td colSpan="4" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>All drivers are compliant!</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: '1.5rem' }}>Vehicles In Shop</h3>
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Reg Number</th>
                  <th>Model</th>
                  <th>Odometer</th>
                </tr>
              </thead>
              <tbody>
                {inShopVehicles.map(v => (
                  <tr key={v._id}>
                    <td style={{ fontWeight: 600 }}>{v.registrationNumber}</td>
                    <td>{v.nameModel}</td>
                    <td>{v.odometer} km</td>
                  </tr>
                ))}
                {inShopVehicles.length === 0 && (
                  <tr><td colSpan="3" style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No vehicles currently in maintenance.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyDashboard;
