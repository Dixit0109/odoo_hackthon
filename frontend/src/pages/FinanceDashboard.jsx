import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { DollarSign, TrendingUp, PieChart, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const FinanceDashboard = () => {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get('http://localhost:5050/api/vehicles');
        setVehicles(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const totalAcquisitionCost = vehicles.reduce((sum, v) => sum + v.acquisitionCost, 0);
  const activeFleetCount = vehicles.filter(v => v.status === 'On Trip' || v.status === 'Available').length;
  
  // Mock financial chart data for the hackathon
  const chartData = [
    { name: 'Jan', revenue: 40000, expenses: 24000 },
    { name: 'Feb', revenue: 30000, expenses: 13980 },
    { name: 'Mar', revenue: 20000, expenses: 9800 },
    { name: 'Apr', revenue: 27800, expenses: 3908 },
    { name: 'May', revenue: 18900, expenses: 4800 },
    { name: 'Jun', revenue: 23900, expenses: 3800 },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Financial Overview</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="card" style={{ borderLeft: '4px solid var(--success)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 600 }}>TOTAL ACQUISITION COST</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>${totalAcquisitionCost.toLocaleString()}</div>
            </div>
            <DollarSign color="var(--success)" size={32} opacity={0.8} />
          </div>
        </div>
        
        <div className="card" style={{ borderLeft: '4px solid var(--accent-primary)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 600 }}>MONTHLY REVENUE</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>$23,900</div>
            </div>
            <TrendingUp color="var(--accent-primary)" size={32} opacity={0.8} />
          </div>
        </div>
        
        <div className="card" style={{ borderLeft: '4px solid var(--danger)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 600 }}>MONTHLY EXPENSES</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>$3,800</div>
            </div>
            <PieChart color="var(--danger)" size={32} opacity={0.8} />
          </div>
        </div>

        <div className="card" style={{ borderLeft: '4px solid var(--info)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 600 }}>FLEET PROFIT MARGIN</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>84.1%</div>
            </div>
            <Activity color="var(--info)" size={32} opacity={0.8} />
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '2rem' }}>Revenue vs Expenses (YTD)</h3>
        <div style={{ height: '350px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--bg-tertiary)" vertical={false} />
              <XAxis dataKey="name" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }} />
              <Bar dataKey="revenue" fill="var(--success)" name="Revenue" radius={[4, 4, 0, 0]} />
              <Bar dataKey="expenses" fill="var(--danger)" name="Expenses" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default FinanceDashboard;
