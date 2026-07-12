import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Truck, Navigation, CheckCircle, XCircle } from 'lucide-react';

const Trips = () => {
  const [trips, setTrips] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [drivers, setDrivers] = useState([]);
  const [formData, setFormData] = useState({
    source: '', destination: '', vehicle: '', driver: '', cargoWeight: '', plannedDistance: ''
  });
  const [error, setError] = useState('');

  const fetchData = async () => {
    try {
      const [tripsRes, vehiclesRes, driversRes] = await Promise.all([
        axios.get('http://localhost:5050/api/trips'),
        axios.get('http://localhost:5050/api/vehicles'),
        axios.get('http://localhost:5050/api/drivers')
      ]);
      setTrips(tripsRes.data);
      setVehicles(vehiclesRes.data);
      setDrivers(driversRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await axios.post('http://localhost:5050/api/trips', formData);
      setFormData({ source: '', destination: '', vehicle: '', driver: '', cargoWeight: '', plannedDistance: '' });
      fetchData();
    } catch (err) {
      setError(err.response?.data?.error || 'Error creating trip');
    }
  };

  const handleDispatch = async (id) => {
    try {
      await axios.patch(`http://localhost:5050/api/trips/${id}/dispatch`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.error || 'Error dispatching');
    }
  };

  const handleComplete = async (id) => {
    try {
      await axios.patch(`http://localhost:5050/api/trips/${id}/complete`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.error || 'Error completing trip');
    }
  };

  const handleCancel = async (id) => {
    try {
      await axios.patch(`http://localhost:5050/api/trips/${id}/cancel`);
      fetchData();
    } catch (err) {
      alert(err.response?.data?.error || 'Error canceling trip');
    }
  };

  const selectedVehicle = vehicles.find(v => v._id === formData.vehicle);
  const capacityError = selectedVehicle && Number(formData.cargoWeight) > selectedVehicle.maxLoadCapacity;

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
      {/* Create Trip Form */}
      <div>
        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Navigation size={24} color="var(--accent-primary)" /> Create Trip
        </h2>
        <div className="card">
          <form onSubmit={handleCreate}>
            <div className="form-group">
              <label className="form-label">Source</label>
              <input type="text" className="form-input" required 
                value={formData.source} onChange={e => setFormData({...formData, source: e.target.value})} />
            </div>
            <div className="form-group">
              <label className="form-label">Destination</label>
              <input type="text" className="form-input" required 
                value={formData.destination} onChange={e => setFormData({...formData, destination: e.target.value})} />
            </div>
            
            <div className="form-group">
              <label className="form-label">Vehicle (Available Only)</label>
              <select className="form-input" required 
                value={formData.vehicle} onChange={e => setFormData({...formData, vehicle: e.target.value})}>
                <option value="">Select Vehicle</option>
                {vehicles.filter(v => v.status === 'Available').map(v => (
                  <option key={v._id} value={v._id}>{v.registrationNumber} - {v.maxLoadCapacity} kg</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Driver (Available Only)</label>
              <select className="form-input" required 
                value={formData.driver} onChange={e => setFormData({...formData, driver: e.target.value})}>
                <option value="">Select Driver</option>
                {drivers.filter(d => d.status === 'Available').map(d => (
                  <option key={d._id} value={d._id}>{d.name} ({d.licenseNumber})</option>
                ))}
              </select>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Cargo Weight (kg)</label>
                <input type="number" className="form-input" required 
                  value={formData.cargoWeight} onChange={e => setFormData({...formData, cargoWeight: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Planned Distance (km)</label>
                <input type="number" className="form-input" required 
                  value={formData.plannedDistance} onChange={e => setFormData({...formData, plannedDistance: e.target.value})} />
              </div>
            </div>

            {error && (
              <div style={{ padding: '1rem', backgroundColor: 'rgba(239,68,68,0.1)', color: 'var(--danger)', borderRadius: 'var(--radius-md)', marginBottom: '1rem', border: '1px solid var(--danger)' }}>
                {error}
              </div>
            )}

            {capacityError && (
              <div style={{ padding: '1rem', backgroundColor: 'rgba(239,68,68,0.1)', color: 'var(--danger)', borderRadius: 'var(--radius-md)', marginBottom: '1rem', border: '1px solid var(--danger)' }}>
                <XCircle size={16} style={{ display: 'inline', marginRight: '0.5rem', verticalAlign: 'middle' }} />
                Vehicle Capacity: {selectedVehicle.maxLoadCapacity} kg. Cargo Weight: {formData.cargoWeight} kg.<br/>
                <strong>Capacity exceeded by {Number(formData.cargoWeight) - selectedVehicle.maxLoadCapacity} kg - dispatch blocked.</strong>
              </div>
            )}

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }} disabled={capacityError}>
                Create Trip
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Live Board */}
      <div>
        <h2 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Truck size={24} color="var(--status-dispatched)" /> Live Board
        </h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {trips.slice().reverse().map(trip => (
            <div key={trip._id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h4 style={{ color: 'var(--text-secondary)' }}>{trip._id.slice(-6).toUpperCase()}</h4>
                  <div style={{ fontSize: '1.1rem', fontWeight: '500' }}>
                    {trip.source} &rarr; {trip.destination}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ color: 'var(--text-secondary)' }}>{trip.vehicle?.registrationNumber} / {trip.driver?.name}</div>
                  <div style={{ fontSize: '0.875rem', marginTop: '0.25rem' }}>{trip.plannedDistance} km</div>
                </div>
              </div>
              
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '1rem', borderTop: '1px dashed var(--bg-tertiary)' }}>
                <span className={`badge badge-${trip.status.toLowerCase()}`}>{trip.status}</span>
                
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  {trip.status === 'Draft' && (
                    <>
                      <button onClick={() => handleCancel(trip._id)} className="btn btn-secondary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}>Cancel</button>
                      <button onClick={() => handleDispatch(trip._id)} className="btn btn-primary" style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem' }}>Dispatch</button>
                    </>
                  )}
                  {trip.status === 'Dispatched' && (
                    <button onClick={() => handleComplete(trip._id)} className="btn" style={{ padding: '0.4rem 0.75rem', fontSize: '0.85rem', backgroundColor: 'rgba(5, 205, 153, 0.1)', color: 'var(--success)', fontWeight: 'bold' }}>
                      <CheckCircle size={14} style={{ marginRight: '4px' }} /> Mark Complete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
          
          {trips.length === 0 && (
            <div className="card" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
              No trips found. Create one to get started!
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Trips;
