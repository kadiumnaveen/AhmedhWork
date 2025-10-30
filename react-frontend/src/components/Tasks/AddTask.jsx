import React, { useState } from 'react';
import TaskService from '../../services/TaskService';
import { useHistory } from 'react-router-dom';
import { TabView, TabPanel } from 'primereact/tabview';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Button } from 'primereact/button';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';

const AddTask = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const history = useHistory();

  // Example business hours data
  const [businessHours, setBusinessHours] = useState([
    { id: 1, day: 'Monday', open: '09:00', close: '17:00', note: 'Regular' },
    { id: 2, day: 'Tuesday', open: '09:00', close: '17:00', note: 'Regular' },
  ]);

  const handleEdit = (rowData) => {
    // Implement your edit logic here
    alert(`Edit row with id: ${rowData.id}`);
  };

  const handleDelete = (rowData) => {
    setBusinessHours(businessHours.filter(bh => bh.id !== rowData.id));
  };

  const actionBodyTemplate = (rowData) => (
    <div
      style={{
        display: 'flex',
        justifyContent: 'flex-start',
        alignItems: 'center',
        gap: '0.5rem',
      }}
    >
      <Button
        icon="pi pi-pencil"
        className="p-button-rounded p-button-text p-button-info"
        onClick={() => handleEdit(rowData)}
        tooltip="Edit"
        style={{ borderRadius: '50%' }}
      />
      <Button
        icon="pi pi-trash"
        className="p-button-rounded p-button-text p-button-danger"
        onClick={() => handleDelete(rowData)}
        tooltip="Delete"
        style={{ borderRadius: '50%' }}
      />
    </div>
  );

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Title is required');
      return;
    }
    setError('');
    try {
      const res = await TaskService.addTask({ title, description, done: false });
      setAddedId(res.data.id);
      setShowSuccess(true);
    } catch (err) {
      setError('Failed to add task');
    }
  };

  const handleSuccessOk = () => {
    setShowSuccess(false);
    history.push('/tasks');
  };

  return (
    <div className="container mt-4" style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ width: '100%', maxWidth: 700 }}>
        <TabView>
          <TabPanel header="Task">
            <h3 className="text-center">Add Task</h3>
            <form onSubmit={handleSubmit} className="mb-3">
              <div className="form-group">
                <label>Title<span className="text-danger">*</span></label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Task title"
                  value={title}
                  style={{
                    borderColor: error ? 'red' : undefined,
                    boxShadow: error ? '0 0 0 0.2rem rgba(255,0,0,.25)' : undefined
                  }}
                  onChange={e => {
                    setTitle(e.target.value);
                    if (e.target.value.trim()) setError('');
                  }}
                />
                {error && <div className="text-danger mb-2">{error}</div>}
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea
                  className="form-control"
                  placeholder="Description"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  rows={3}
                />
              </div>
              <button className="btn btn-primary btn-block" type="submit">Add</button>
            </form>

            {/* Example Table */}
            <div className="mt-4">
              <h5>Task Table (Example)</h5>
              <table className="table table-bordered">
                <thead>
                  <tr>
                    <th>#</th>
                    <th>Title</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>1</td>
                    <td>Sample Task</td>
                    <td>Sample Description</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Success Modal */}
            {showSuccess && (
              <div
                className="modal"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'fixed',
                  top: 0,
                  left: 0,
                  width: '100vw',
                  height: '100vh',
                  background: 'rgba(0,0,0,0.3)',
                  zIndex: 1050
                }}
              >
                <div className="modal-dialog" style={{ margin: 0 }}>
                  <div className="modal-content">
                    <div className="modal-header">
                      <h5 className="modal-title">Task Added</h5>
                    </div>
                    <div className="modal-body">
                      Task added successfully!<br />
                      <b>Task ID: {addedId}</b>
                    </div>
                    <div className="modal-footer">
                      <button className="btn btn-success" onClick={handleSuccessOk}>OK</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </TabPanel>
          <TabPanel header="Business Hours">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <h5 style={{ margin: 0 }}>Business Hours</h5>
              <Button
                label="Add"
                icon="pi pi-plus"
                className="p-button-primary p-button-rounded"
                style={{ borderRadius: '2rem', height: '2rem', padding: '0 1.25rem', fontSize: '1rem' }}
                onClick={() => {
                  // Add your add logic here
                  alert('Add new business hour');
                }}
              />
            </div>
            <DataTable
              value={businessHours}
              responsiveLayout="scroll"
            >
              <Column field="day" header="Day" />
              <Column field="open" header="Open Time" />
              <Column field="close" header="Close Time" />
              <Column field="note" header="Note" />
              <Column
                body={actionBodyTemplate}
                header={<div style={{ textAlign: 'center', width: '100%' }}>Actions</div>}
                style={{ minWidth: '120px', textAlign: 'center' }}
                headerStyle={{ textAlign: 'center' }}
                bodyStyle={{ textAlign: 'center' }}
              />
            </DataTable>
          </TabPanel>
        </TabView>
      </div>
    </div>
  );
};

export default AddTask;