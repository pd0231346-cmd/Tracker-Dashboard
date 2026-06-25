import React, { useState } from 'react';
import './App.css'; // Direct-aa build-in styling kaga

function App() {
  // 1. Initial State for Assignments List
  const [assignments, setAssignments] = useState([
    { id: 1, title: 'Data Structures Lab 1', subject: 'DSA', dueDate: '2026-06-20', status: 'Submitted' },
    { id: 2, title: 'Web Tech Project', subject: 'Java', dueDate: '2026-06-24', status: 'Late' },
    { id: 3, title: 'AI Assignment 2', subject: 'AI', dueDate: '2026-06-28', status: 'Pending' },
  ]);

  // 2. Form Inputs State
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('All'); // Default for form or filter
  const [formSubject, setFormSubject] = useState('DSA'); // Separate state for form
  const [dueDate, setDueDate] = useState('');
  
  // 3. Filter State
  const [filterSubject, setFilterSubject] = useState('All');

  // 4. Add New Assignment Function
  const handleAddAssignment = (e) => {
    e.preventDefault();
    if (!title || !dueDate) {
      alert("Please fill all details!");
      return;
    }

    const newAssignment = {
      id: Date.now(),
      title: title,
      subject: formSubject,
      dueDate: dueDate,
      status: 'Pending', // Default status for new ones
    };

    setAssignments([...assignments, newAssignment]);
    setTitle('');
    setDueDate('');
  };

  // 5. Change Status Function
  const toggleStatus = (id, currentStatus) => {
    const statusOrder = ['Pending', 'Submitted', 'Late'];
    const nextStatus = statusOrder[(statusOrder.indexOf(currentStatus) + 1) % statusOrder.length];
    
    setAssignments(assignments.map(asm => 
      asm.id === id ? { ...asm, status: nextStatus } : asm
    ));
  };

  // 6. Dashboard Calculations
  const total = assignments.length;
  const submitted = assignments.filter(a => a.status === 'Submitted').length;
  const pending = assignments.filter(a => a.status === 'Pending').length;
  const late = assignments.filter(a => a.status === 'Late').length;

  // 7. Filter Logic
  const filteredAssignments = filterSubject === 'All' 
    ? assignments 
    : assignments.filter(a => a.subject === filterSubject);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', maxWidth: '900px', margin: '0 auto' }}>
      <h1 style={{ textAlign: 'center', color: '#333' }}>GradTrack: College Assignment Tracker</h1>
      
      {/* --- DASHBOARD SUMMARY --- */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '30px', gap: '15px' }}>
        <div style={{ flex: 1, background: '#e3f2fd', padding: '15px', borderRadius: '8px', textAlign: 'center' }}>
          <h3>Total</h3> <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{total}</p>
        </div>
        <div style={{ flex: 1, background: '#e8f5e9', padding: '15px', borderRadius: '8px', textAlign: 'center', color: 'green' }}>
          <h3>Submitted</h3> <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{submitted}</p>
        </div>
        <div style={{ flex: 1, background: '#fff3e0', padding: '15px', borderRadius: '8px', textAlign: 'center', color: 'orange' }}>
          <h3>Pending</h3> <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{pending}</p>
        </div>
        <div style={{ flex: 1, background: '#ffebee', padding: '15px', borderRadius: '8px', textAlign: 'center', color: 'red' }}>
          <h3>Late</h3> <p style={{ fontSize: '24px', fontWeight: 'bold' }}>{late}</p>
        </div>
      </div>

      {/* --- ADD ASSIGNMENT FORM --- */}
      <div style={{ background: '#f5f5f5', padding: '20px', borderRadius: '8px', marginBottom: '30px' }}>
        <h3>Add New Assignment</h3>
        <form onSubmit={handleAddAssignment} style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <input 
            type="text" 
            placeholder="Assignment Title" 
            value={title} 
            onChange={(e) => setTitle(e.target.value)}
            style={{ padding: '8px', flex: 2, minWidth: '200px' }}
          />
          <select value={formSubject} onChange={(e) => setFormSubject(e.target.value)} style={{ padding: '8px', flex: 1 }}>
            <option value="DSA">DSA</option>
            <option value="Java">Java</option>
            <option value="AI">AI</option>
            <option value="Maths">Maths</option>
          </select>
          <input 
            type="date" 
            value={dueDate} 
            onChange={(e) => setDueDate(e.target.value)}
            style={{ padding: '8px', flex: 1 }}
          />
          <button type="submit" style={{ padding: '8px 15px', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
            Add
          </button>
        </form>
      </div>

      {/* --- FILTER SECTION --- */}
      <div style={{ marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <label><strong>Filter by Subject:</strong></label>
        <select value={filterSubject} onChange={(e) => setFilterSubject(e.target.value)} style={{ padding: '6px' }}>
          <option value="All">All Subjects</option>
          <option value="DSA">DSA</option>
          <option value="Java">Java</option>
          <option value="AI">AI</option>
          <option value="Maths">Maths</option>
        </select>
      </div>

      {/* --- ASSIGNMENTS TABLE --- */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '10px' }}>
        <thead>
          <tr style={{ background: '#333', color: 'white', textAlign: 'left' }}>
            <th style={{ padding: '12px' }}>Title</th>
            <th style={{ padding: '12px' }}>Subject</th>
            <th style={{ padding: '12px' }}>Due Date</th>
            <th style={{ padding: '12px' }}>Status (Click to Change)</th>
          </tr>
        </thead>
        <tbody>
          {filteredAssignments.map((asm) => (
            <tr key={asm.id} style={{ borderBottom: '1px solid #ddd' }}>
              <td style={{ padding: '12px' }}>{asm.title}</td>
              <td style={{ padding: '12px' }}><span style={{ background: '#eee', padding: '3px 8px', borderRadius: '4px' }}>{asm.subject}</span></td>
              <td style={{ padding: '12px' }}>{asm.dueDate}</td>
              <td style={{ padding: '12px' }}>
                <button 
                  onClick={() => toggleStatus(asm.id, asm.status)}
                  style={{
                    padding: '5px 10px',
                    borderRadius: '4px',
                    border: 'none',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    color: 'white',
                    backgroundColor: asm.status === 'Submitted' ? '#28a745' : asm.status === 'Pending' ? '#ffc107' : '#dc3545'
                  }}
                >
                  {asm.status}
                </button>
              </td>
            </tr>
          ))}
          {filteredAssignments.length === 0 && (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center', padding: '20px', color: '#777' }}>No assignments found.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;