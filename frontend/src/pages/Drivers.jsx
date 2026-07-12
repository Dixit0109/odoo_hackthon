import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus } from 'lucide-react';

const Drivers = () => {
  const [drivers, setDrivers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingDriver, setEditingDriver] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: 'password123',
    licenseNumber: '',
    licenseCategory: 'Commercial',
    licenseExpiryDate: '',
    contactNumber: '',
    safetyScore: 100,
    status: 'Available'
  });
  
  const fetchDrivers = async () => {
    try {
      const res = await axios.get('http://localhost:5050/api/drivers');
      setDrivers(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchDrivers();
  }, []);

  const handleEditClick = (driver) => {
    setEditingDriver(driver);
    setFormData({
      name: driver.name || '',
      email: driver.email || '',
      password: 'password123',
      licenseNumber: driver.licenseNumber || '',
      licenseCategory: driver.licenseCategory || 'Commercial',
      licenseExpiryDate: driver.licenseExpiryDate ? new Date(driver.licenseExpiryDate).toISOString().split('T')[0] : '',
      contactNumber: driver.contactNumber || '',
      safetyScore: driver.safetyScore !== undefined ? driver.safetyScore : 100,
      status: driver.status || 'Available'
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingDriver(null);
    setFormData({
      name: '',
      email: '',
      password: 'password123',
      licenseNumber: '',
      licenseCategory: 'Commercial',
      licenseExpiryDate: '',
      contactNumber: '',
      safetyScore: 100,
      status: 'Available'
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingDriver) {
        await axios.put(`http://localhost:5050/api/drivers/${editingDriver._id}`, formData);
      } else {
        await axios.post('http://localhost:5050/api/drivers', formData);
      }
      handleCloseModal();
      fetchDrivers();
    } catch (err) {
      alert('Error saving driver: ' + (err.response?.data?.error || err.message));
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h2>Driver Management</h2>
        <button className="btn btn-primary" onClick={() => setShowModal(true)}>
          <Plus size={18} /> Add Driver
        </button>
      </div>

      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, backdropFilter: 'blur(4px)' }}>
          <div className="card" style={{ width: '500px', maxWidth: '95%', maxHeight: '90vh', overflowY: 'auto' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>{editingDriver ? 'Edit Driver' : 'Add New Driver'}</h3>
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input type="text" className="form-input" required value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                {!editingDriver && (
                  <div className="form-group">
                    <label className="form-label">Email (For Login)</label>
                    <input type="email" className="form-input" required value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                  </div>
                )}
                {editingDriver && (
                  <div className="form-group">
                    <label className="form-label">Safety Score</label>
                    <input type="number" min="0" max="100" className="form-input" required value={formData.safetyScore} onChange={e => setFormData({...formData, safetyScore: Number(e.target.value)})} />
                  </div>
                )}
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">License Number</label>
                  <input type="text" className="form-input" required value={formData.licenseNumber} onChange={e => setFormData({...formData, licenseNumber: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-input" required value={formData.licenseCategory} onChange={e => setFormData({...formData, licenseCategory: e.target.value})}>
                    <option value="Commercial">Commercial</option>
                    <option value="Heavy">Heavy</option>
                    <option value="Standard">Standard</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">License Expiry</label>
                  <input type="date" className="form-input" required value={formData.licenseExpiryDate} onChange={e => setFormData({...formData, licenseExpiryDate: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Contact Number</label>
                  <input type="text" className="form-input" required value={formData.contactNumber} onChange={e => setFormData({...formData, contactNumber: e.target.value})} />
                </div>
              </div>
              
              {editingDriver && (
                <div className="form-group">
                  <label className="form-label">Status</label>
                  <select className="form-input" required value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                    <option value="Available">Available</option>
                    <option value="On Trip">On Trip</option>
                    <option value="Off Duty">Off Duty</option>
                    <option value="Suspended">Suspended</option>
                  </select>
                </div>
              )}

              {!editingDriver && (
                <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '1rem' }}>* Default password for new driver accounts is 'password123'</p>
              )}
              
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={handleCloseModal}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Save Driver</button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>License #</th>
              <th>Category</th>
              <th>Expiry</th>
              <th>Contact</th>
              <th>Safety Score</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {drivers.map(d => (
              <tr key={d._id}>
                <td style={{ fontWeight: 600 }}>{d.name}</td>
                <td>{d.licenseNumber}</td>
                <td>{d.licenseCategory}</td>
                <td>{new Date(d.licenseExpiryDate).toLocaleDateString()}</td>
                <td>{d.contactNumber}</td>
                <td>
                  <span style={{ 
                    color: d.safetyScore >= 90 ? 'var(--success)' : d.safetyScore >= 75 ? 'var(--warning)' : 'var(--danger)',
                    fontWeight: 600
                  }}>
                    {d.safetyScore}
                  </span>
                </td>
                <td>
                  <span className={`badge badge-${d.status.toLowerCase().replace(' ', '')}`}>
                    {d.status}
                  </span>
                </td>
                <td>
                  <button className="btn" onClick={() => handleEditClick(d)} style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-primary)' }}>Edit</button>
                </td>
              </tr>
            ))}
            {drivers.length === 0 && <tr><td colSpan="8" style={{ textAlign: 'center', padding: '2rem' }}>No drivers found.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Drivers;
