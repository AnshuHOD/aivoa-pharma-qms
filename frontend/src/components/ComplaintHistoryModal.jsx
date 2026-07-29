import React, { useState, useEffect } from 'react';
import { X, Search, Database, AlertCircle, FileText, CheckCircle, RefreshCw } from 'lucide-react';
import axios from 'axios';

export default function ComplaintHistoryModal({ isOpen, onClose }) {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filter, setFilter] = useState('');

  const fetchComplaints = async () => {
    setLoading(true);
    try {
      const res = await axios.get('/api/complaints');
      setComplaints(res.data);
    } catch (err) {
      console.error('Error fetching complaints:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchComplaints();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const filtered = complaints.filter(
    (c) =>
      c.complaint_ref.toLowerCase().includes(filter.toLowerCase()) ||
      c.product_name.toLowerCase().includes(filter.toLowerCase()) ||
      c.batch_number.toLowerCase().includes(filter.toLowerCase()) ||
      c.customer_name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <div className="modal-header">
          <div className="modal-title">
            <Database size={20} className="text-indigo" />
            <h3>QMS Complaint Database & Audit Log</h3>
          </div>
          <button className="btn-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-toolbar">
            <div className="search-box">
              <Search size={16} className="search-icon" />
              <input
                type="text"
                placeholder="Search by Ref, Product, Batch or Customer..."
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              />
            </div>
            <button className="btn-refresh" onClick={fetchComplaints} disabled={loading}>
              <RefreshCw size={14} className={loading ? 'spin' : ''} />
              <span>Refresh</span>
            </button>
          </div>

          {loading ? (
            <div className="modal-loading">Loading saved QMS complaints...</div>
          ) : filtered.length === 0 ? (
            <div className="modal-empty">
              <FileText size={36} className="text-muted" />
              <p>No logged complaints found matching search query.</p>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="complaint-table">
                <thead>
                  <tr>
                    <th>Ref Code</th>
                    <th>Product & Type</th>
                    <th>Batch #</th>
                    <th>Customer</th>
                    <th>Defect Type</th>
                    <th>Severity</th>
                    <th>Status</th>
                    <th>Logged Date</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item) => (
                    <tr key={item.id}>
                      <td className="font-mono text-indigo">{item.complaint_ref}</td>
                      <td>
                        <strong>{item.product_name}</strong>
                        <span className="badge-type">{item.product_type}</span>
                      </td>
                      <td className="font-mono">{item.batch_number}</td>
                      <td>{item.customer_name}</td>
                      <td>{item.complaint_type}</td>
                      <td>
                        <span className={`badge-severity ${item.initial_severity.toLowerCase()}`}>
                          {item.initial_severity}
                        </span>
                      </td>
                      <td>
                        <span className="badge-status">{item.status}</span>
                      </td>
                      <td className="text-muted">{item.created_at}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
