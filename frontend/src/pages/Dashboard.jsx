import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Truck, Navigation, AlertTriangle, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState({
    activeVehicles: 0,
    availableVehicles: 0,
    inMaintenance: 0,
    activeTrips: 0,
    driversOnDuty: 0,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [vehiclesRes, tripsRes, driversRes] = await Promise.all([
          axios.get('http://localhost:5050/api/vehicles'),
          axios.get('http://localhost:5050/api/trips'),
          axios.get('http://localhost:5050/api/drivers')
        ]);
        
        const vehicles = vehiclesRes.data;
        const trips = tripsRes.data;
        const drivers = driversRes.data;

        setStats({
          activeVehicles: vehicles.filter(v => v.status === 'On Trip').length,
          availableVehicles: vehicles.filter(v => v.status === 'Available').length,
          inMaintenance: vehicles.filter(v => v.status === 'In Shop').length,
          activeTrips: trips.filter(t => t.status === 'Dispatched').length,
          driversOnDuty: drivers.filter(d => d.status === 'On Trip').length,
        });
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  const chartData = [
    { name: 'Mon', trips: 12 },
    { name: 'Tue', trips: 19 },
    { name: 'Wed', trips: 15 },
    { name: 'Thu', trips: 22 },
    { name: 'Fri', trips: 28 },
    { name: 'Sat', trips: 14 },
    { name: 'Sun', trips: 8 },
  ];

  return (
    <div>
      <h2 style={{ marginBottom: '2rem' }}>Fleet Overview</h2>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="card" style={{ borderLeft: '4px solid var(--status-available)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 600 }}>AVAILABLE VEHICLES</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>{stats.availableVehicles}</div>
            </div>
            <Truck color="var(--status-available)" size={32} opacity={0.8} />
          </div>
        </div>
        
        <div className="card" style={{ borderLeft: '4px solid var(--status-ontrip)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 600 }}>ACTIVE TRIPS</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>{stats.activeTrips}</div>
            </div>
            <Navigation color="var(--status-ontrip)" size={32} opacity={0.8} />
          </div>
        </div>
        
        <div className="card" style={{ borderLeft: '4px solid var(--status-inshop)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 600 }}>IN MAINTENANCE</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>{stats.inMaintenance}</div>
            </div>
            <AlertTriangle color="var(--status-inshop)" size={32} opacity={0.8} />
          </div>
        </div>

        <div className="card" style={{ borderLeft: '4px solid var(--info)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div>
              <div className="text-muted" style={{ fontSize: '0.875rem', fontWeight: 600 }}>DRIVERS ON DUTY</div>
              <div style={{ fontSize: '2rem', fontWeight: 700, marginTop: '0.5rem' }}>{stats.driversOnDuty}</div>
            </div>
            <Activity color="var(--info)" size={32} opacity={0.8} />
          </div>
        </div>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '2rem' }}>Trips This Week</h3>
        <div style={{ height: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--bg-tertiary)" vertical={false} />
              <XAxis dataKey="name" stroke="var(--text-secondary)" />
              <YAxis stroke="var(--text-secondary)" />
              <Tooltip cursor={{ fill: 'rgba(255,255,255,0.05)' }} contentStyle={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }} />
              <Bar dataKey="trips" fill="var(--accent-primary)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
