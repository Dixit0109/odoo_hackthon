import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus } from 'lucide-react';

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [formData, setFormData] = useState({
    registrationNumber: '',
    nameModel: '',
    type: 'Truck',
    maxLoadCapacity: '',
    odometer: '',
    acquisitionCost: '',
    status: 'Available'
  });
  
  const fetchVehicles = async () => {
    try {
      const res = await axios.get('http://localhost:5050/api/vehicles');
      setVehicles(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleEditClick = (vehicle) => {
    setEditingVehicle(vehicle);
    setFormData({
      registrationNumber: vehicle.registrationNumber || '',
      nameModel: vehicle.nameModel || '',
      type: vehicle.type || 'Truck',
      maxLoadCapacity: vehicle.maxLoadCapacity || '',
      odometer: vehicle.odometer || '',
      acquisitionCost: vehicle.acquisitionCost || '',
      status: vehicle.status || 'Available'
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingVehicle(null);
    setFormData({
      registrationNumber: '',
      nameModel: '',
      type: 'Truck',
      maxLoadCapacity: '',
      odometer: '',
      acquisitionCost: '',
      status: 'Available'
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingVehicle) {
        await axios.put(`http://localhost:5050/api/vehicles/${editingVehicle._id}`, formData);
      } else {
        await axios.post('http://localhost:5050/api/vehicles', formData);
      }
      handleCloseModal();
      fetchVehicles();
    } catch (err) {
      alert('Error saving vehicle: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Vehicle Registry</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Add Vehicle
        </button>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="card" style={{ width: '400px', maxWidth: '90%' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>{editingVehicle ? 'Edit Vehicle' : 'Add New Vehicle'}</h3>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Registration Number</label>
                <input type="text" className="form-input" required value={formData.registrationNumber} onChange={e => setFormData({...formData, registrationNumber: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Name / Model</label>
                <input type="text" className="form-input" required value={formData.nameModel} onChange={e => setFormData({...formData, nameModel: e.target.value})} />
              </div>
              <div className="form-group">
                <label className="form-label">Type</label>
                <select className="form-input" required value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})}>
                  <option value="Truck">Truck</option>
                  <option value="Van">Van</option>
                  <option value="Bus">Bus</option>
                  <option value="Car">Car</option>
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Max Load (kg)</label>
                  <input type="number" className="form-input" required value={formData.maxLoadCapacity} onChange={e => setFormData({...formData, maxLoadCapacity: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Odometer (km)</label>
                  <input type="number" className="form-input" required value={formData.odometer} onChange={e => setFormData({...formData, odometer: e.target.value})} />
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: editingVehicle ? '1fr 1fr' : '1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Acquisition Cost ($)</label>
                  <input type="number" className="form-input" required value={formData.acquisitionCost} onChange={e => setFormData({...formData, acquisitionCost: e.target.value})} />
                </div>
                {editingVehicle && (
                  <div className="form-group">
                    <label className="form-label">Status</label>
                    <select className="form-input" required value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                      <option value="Available">Available</option>
                      <option value="On Trip">On Trip</option>
                      <option value="In Shop">In Shop</option>
                      <option value="Retired">Retired</option>
                    </select>
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Vehicle</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Reg Number</th>
              <th>Model</th>
              <th>Type</th>
              <th>Capacity</th>
              <th>Odometer</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {vehicles.map(v => (
              <tr key={v._id}>
                <td style={{ fontWeight: 600 }}>{v.registrationNumber}</td>
                <td>{v.nameModel}</td>
                <td>{v.type}</td>
                <td>{v.maxLoadCapacity} kg</td>
                <td>{v.odometer} km</td>
                <td>
                  <span className={`badge badge-${v.status.toLowerCase().replace(' ', '')}`}>
                    {v.status}
                  </span>
                </td>
                <td>
                  <button className="btn" onClick={() => handleEditClick(v)} style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>Edit</button>
                </td>
              </tr>
            ))}
            {vehicles.length === 0 && <tr><td colSpan="7" style={{ textAlign: 'center', padding: '2rem' }}>No vehicles found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Vehicles;
