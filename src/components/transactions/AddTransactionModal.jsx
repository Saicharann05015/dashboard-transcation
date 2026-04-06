import React from 'react';
import { X } from 'lucide-react';

function AddTransactionModal({ role, closeModal, setTransactions }) {
  // don't show to viewers
  if (role !== 'Admin') {
    return null;
  }

  const submitForm = (e) => {
    e.preventDefault();
    
    // get form data easily
    const formData = new FormData(e.target);
    
    const newRecord = {
      id: new Date().getTime(), // generate a unique id
      name: formData.get('name'),
      amount: Number(formData.get('amount')),
      category: formData.get('category'),
      type: formData.get('type'),
      date: formData.get('date') || new Date().toISOString().split('T')[0]
    };
    
    // add it to state array
    setTransactions((oldRecords) => {
      return [...oldRecords, newRecord];
    });
    
    closeModal();
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content card">
        <div className="modal-header">
          <h2 className="chart-title" style={{ margin: 0 }}>New Transaction</h2>
          <button className="close-btn" onClick={closeModal} aria-label="close">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={submitForm}>
          <div className="form-group">
            <label>Description</label>
            <input type="text" name="name" required className="form-control" placeholder="What was this for?" />
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div className="form-group">
              <label>Cost / Amount</label>
              <input type="number" step="0.01" name="amount" required className="form-control" placeholder="0.00" />
            </div>
            
            <div className="form-group">
              <label>Date</label>
              <input type="date" name="date" required className="form-control" defaultValue={new Date().toISOString().split('T')[0]} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
            <div className="form-group">
              <label>Type</label>
              <select name="type" required className="form-control">
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Category</label>
              <input type="text" name="category" required className="form-control" placeholder="e.g. Utilities, Salary" />
            </div>
          </div>
          
          <div className="modal-actions">
            <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button type="submit" className="btn btn-primary">Save</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddTransactionModal;
