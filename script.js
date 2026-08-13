const { useEffect, useState } = React;

const initialPatients = [
  { name: 'Rahul Mehta', age: 34, department: 'Cardiology', doctor: 'Dr. Meera Nair', status: 'Checked In', visits: 4 },
  { name: 'Priya Reddy', age: 42, department: 'Neurology', doctor: 'Dr. Rohan Iyer', status: 'Treatment', visits: 2 },
  { name: 'Aditya Nair', age: 27, department: 'Pediatrics', doctor: 'Dr. Ananya Rao', status: 'Recovery', visits: 6 },
  { name: 'Sonal Kapoor', age: 51, department: 'Orthopedics', doctor: 'Dr. Karan Singh', status: 'Checked In', visits: 3 }
];

const initialAppointments = [
  { time: '09:30 AM', title: 'Cardiology review', doctor: 'Meera Nair' },
  { time: '11:00 AM', title: 'Neuro consult', doctor: 'Rohan Iyer' },
  { time: '01:45 PM', title: 'Pediatric follow-up', doctor: 'Ananya Rao' }
];

const initialBookedPatients = [
  { name: 'Rahul Mehta', doctor: 'Dr. Meera Nair', slot: '12 Jun, 09:30 AM', status: 'Confirmed' },
  { name: 'Priya Reddy', doctor: 'Dr. Rohan Iyer', slot: '12 Jun, 11:00 AM', status: 'Awaiting' },
  { name: 'Aditya Nair', doctor: 'Dr. Ananya Rao', slot: '12 Jun, 01:45 PM', status: 'Confirmed' }
];

const initialMedicineStock = [
  { name: 'Paracetamol 650', qty: 120, rate: 64 },
  { name: 'Cough Syrup', qty: 85, rate: 128 },
  { name: 'Vitamin D3', qty: 60, rate: 210 },
  { name: 'Amoxicillin', qty: 48, rate: 180 }
];

function App() {
  const [patients, setPatients] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [appointments, setAppointments] = useState([]);
  const [bookedPatients, setBookedPatients] = useState(initialBookedPatients);
  const [medicineStock, setMedicineStock] = useState(initialMedicineStock);
  const [stats, setStats] = useState({ totalPatients: 3280, totalAppointments: 184 });
  const [showRegisterForm, setShowRegisterForm] = useState(false);
  const [newPatientForm, setNewPatientForm] = useState({
    name: '',
    age: '',
    email: '',
    phone: '',
    department: 'Cardiology',
    doctor: 'Dr. Meera Nair'
  });
  const [formData, setFormData] = useState({
    patient: '',
    department: 'Cardiology',
    doctor: 'Dr. Meera Nair',
    time: ''
  });
  const [purchaseForm, setPurchaseForm] = useState({
    item: 'Paracetamol 650',
    quantity: 10
  });

  useEffect(() => {
    setPatients(initialPatients);
    setAppointments(initialAppointments);
  }, []);

  useEffect(() => {
    const visibleCount = statusFilter === 'all'
      ? patients.length
      : patients.filter((patient) => patient.status === statusFilter).length;

    setStats((prev) => ({
      ...prev,
      totalPatients: 3280 + visibleCount
    }));
  }, [patients, statusFilter]);

  const filteredPatients = statusFilter === 'all'
    ? patients
    : patients.filter((patient) => patient.status === statusFilter);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.patient || !formData.time) return;

    const appointmentTime = new Date(formData.time).toLocaleString([], {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit'
    });

    setAppointments((prev) => [{
      time: appointmentTime,
      title: `${formData.department} consultation`,
      doctor: formData.doctor
    }, ...prev]);

    setBookedPatients((prev) => [{
      name: formData.patient,
      doctor: formData.doctor,
      slot: appointmentTime,
      status: 'Confirmed'
    }, ...prev]);

    setStats((prev) => ({
      ...prev,
      totalAppointments: prev.totalAppointments + 1
    }));

    setFormData({
      patient: '',
      department: 'Cardiology',
      doctor: 'Dr. Meera Nair',
      time: ''
    });
  };

  const handleMedicinePurchase = (event) => {
    event.preventDefault();

    const qty = Number(purchaseForm.quantity);
    if (!qty || qty <= 0) return;

    setMedicineStock((prev) => prev.map((item) =>
      item.name === purchaseForm.item
        ? { ...item, qty: item.qty + qty }
        : item
    ));

    setPurchaseForm((prev) => ({ ...prev, quantity: 10 }));
  };

  const handleRegisterPatient = (event) => {
    event.preventDefault();

    if (!newPatientForm.name || !newPatientForm.email) return;

    const registeredPatient = {
      name: newPatientForm.name,
      age: Number(newPatientForm.age) || 28,
      department: newPatientForm.department,
      doctor: newPatientForm.doctor,
      status: 'Checked In',
      visits: 1
    };

    setPatients((prev) => [registeredPatient, ...prev]);
    setBookedPatients((prev) => [{
      name: newPatientForm.name,
      doctor: newPatientForm.doctor,
      slot: 'New registration',
      status: 'Confirmed'
    }, ...prev]);
    setStats((prev) => ({
      ...prev,
      totalPatients: prev.totalPatients + 1,
      totalAppointments: prev.totalAppointments + 1
    }));
    setNewPatientForm({
      name: '',
      age: '',
      email: '',
      phone: '',
      department: 'Cardiology',
      doctor: 'Dr. Meera Nair'
    });
    setShowRegisterForm(false);
  };

  return (
    <>
      {showRegisterForm ? (
        <div className="register-overlay" onClick={() => setShowRegisterForm(false)}>
          <div className="register-modal" onClick={(event) => event.stopPropagation()}>
            <div className="panel-header modal-header">
              <div>
                <p className="eyebrow">New patient</p>
                <h3>Patient Registration</h3>
              </div>
              <button type="button" className="text-btn" onClick={() => setShowRegisterForm(false)}>Close</button>
            </div>

            <form onSubmit={handleRegisterPatient} className="register-form">
              <div className="form-row">
                <label>
                  Full name
                  <input type="text" value={newPatientForm.name} onChange={(event) => setNewPatientForm((prev) => ({ ...prev, name: event.target.value }))} required />
                </label>
                <label>
                  Age
                  <input type="number" min="1" value={newPatientForm.age} onChange={(event) => setNewPatientForm((prev) => ({ ...prev, age: event.target.value }))} required />
                </label>
            </div>

              <div className="form-row">
                <label>
                  Email
                  <input type="email" value={newPatientForm.email} onChange={(event) => setNewPatientForm((prev) => ({ ...prev, email: event.target.value }))} required />
                </label>
                <label>
                  Phone
                  <input type="tel" value={newPatientForm.phone} onChange={(event) => setNewPatientForm((prev) => ({ ...prev, phone: event.target.value }))} />
                </label>
              
                  <select value={newPatientForm.department} onChange={(event) => setNewPatientForm((prev) => ({ ...prev, department: event.target.value }))}>
                    <option value="Cardiology">Cardiology</option>
                    <option value="Neurology">Neurology</option>
                    <option value="Pediatrics">Pediatrics</option>
                    <option value="Orthopedics">Orthopedics</option>
                    <option value="Dermatology">Dermatology</option>
                  </select>
                <label>
                  Preferred Doctor
                  <select value={newPatientForm.doctor} onChange={(event) => setNewPatientForm((prev) => ({ ...prev, doctor: event.target.value }))}>
                    <option value="Dr. Meera Nair">Dr. Meera Nair</option>
                    <option value="Dr. Rohan Iyer">Dr. Rohan Iyer</option>
                    <option value="Dr. Ananya Rao">Dr. Ananya Rao</option>
                    <option value="Dr. Karan Singh">Dr. Karan Singh</option>
                  </select>
                </label>
              </div>

              <div className="register-actions">
                <button type="button" className="secondary-btn" onClick={() => setShowRegisterForm(false)}>Cancel</button>
                <button type="submit" className="primary-btn">Register Patient</button>
              </div>
            </form>
          </div>
        </div>
      ) : null}

      <div className="app-shell">
      <aside className="sidebar">
        <div className="brand-wrap">
          <div className="brand-mark">+</div>
          <div>
            <p className="eyebrow">Multi-speciality care</p>
            <h2>Vedic Care</h2>
          </div>
        </div>

        <nav className="nav">
          <a className="nav-item active" href="#overview">Overview</a>
          <a className="nav-item" href="#patients">Patients</a>
          <a className="nav-item" href="#appointments">Appointments</a>
          <a className="nav-item" href="#doctors">Doctors</a>
          <a className="nav-item" href="#billing">Billing</a>
          <a className="nav-item" href="#billing">Inventory</a>
        </nav>

        <div className="support-card">
          <p>Emergency</p>
          <h3>24/7 Support</h3>
          <button>Call +91 80 4567 8901</button>
        </div>
      </aside>

      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Good morning, Bengaluru</p>
            <h1>Hospital Operations Dashboard</h1>
          </div>

          <div className="topbar-actions">
            <div className="search-box">
              <span>⌕</span>
              <input type="text" placeholder="Search patient, doctor, bill" />
            </div>
            
          </div>
        </header>

        <section id="overview" className="stats-grid">
          <article className="stat-card accent-blue">
            <div className="stat-head">
              <p>Total Patients</p>
              <span className="pill success">+12.4%</span>
            </div>
            <h3>{stats.totalPatients.toLocaleString()}</h3>
            <small>Compared to last month</small>
          </article>

          <article className="stat-card accent-green">
            <div className="stat-head">
              <p>Appointments</p>
              <span className="pill neutral">Today</span>
            </div>
            <h3>{stats.totalAppointments}</h3>
            <small>48 pending confirmations</small>
          </article>

          <article className="stat-card accent-orange">
            <div className="stat-head">
              <p>Doctors On Duty</p>
              <span className="pill warning">Live</span>
            </div>
            <h3>29</h3>
            <small>5 specialists available</small>
          </article>

          <article className="stat-card accent-purple">
            <div className="stat-head">
              <p>Revenue</p>
              <span className="pill success">+8.2%</span>
            </div>
            <h3>₹84.6L</h3>
            <small>Monthly collection</small>
          </article>
        </section>

        <section className="content-grid">
          <div className="panel panel-wide">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Overview</p>
                <h3>OPD & Ward Activity</h3>
              </div>
              <button className="text-btn">This Week</button>
            </div>
            <div className="chart-area">
              <div className="chart-bars">
                <span style={{ '--h': '50%' }}></span>
                <span style={{ '--h': '62%' }}></span>
                <span style={{ '--h': '48%' }}></span>
                <span style={{ '--h': '75%' }}></span>
                <span style={{ '--h': '68%' }}></span>
                <span style={{ '--h': '92%' }}></span>
                <span style={{ '--h': '78%' }}></span>
              </div>
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Quick Actions</p>
                <h3>Schedule Visit</h3>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="appointment-form">
              <label>
                Patient Name
                <input type="text" name="patient" value={formData.patient} onChange={handleChange} placeholder="Rahul Mehta" required />
              </label>

              <label>
                Department
                <select name="department" value={formData.department} onChange={handleChange} required>
                  <option value="Cardiology">Cardiology</option>
                  <option value="Neurology">Neurology</option>
                  <option value="Pediatrics">Pediatrics</option>
                  <option value="Orthopedics">Orthopedics</option>
                  <option value="Dermatology">Dermatology</option>
                </select>
              </label>

              <label>
                Doctor
                <select name="doctor" value={formData.doctor} onChange={handleChange} required>
                  <option value="Dr. Meera Nair">Dr. Meera Nair</option>
                  <option value="Dr. Rohan Iyer">Dr. Rohan Iyer</option>
                  <option value="Dr. Ananya Rao">Dr. Ananya Rao</option>
                  <option value="Dr. Karan Singh">Dr. Karan Singh</option>
                </select>
              </label>

              <label>
                Time Slot
                <input type="datetime-local" name="time" value={formData.time} onChange={handleChange} required />
              </label>

              <button type="submit" className="primary-btn full">Confirm Appointment</button>
            </form>
          </div>
        </section>

        <section id="patients" className="panel table-panel">
          <div className="panel-header">
            <div>
              <p className="eyebrow">Records</p>
              <h3>In-Patient Registry</h3>
            </div>
            <div className="table-actions">
              <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} aria-label="Filter by status">
                <option value="all">All Status</option>
                <option value="Checked In">Checked In</option>
                <option value="Treatment">Treatment</option>
                <option value="Recovery">Recovery</option>
              </select>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Patient</th>
                  <th>Department</th>
                  <th>Doctor</th>
                  <th>Status</th>
                  <th>Visits</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.map((patient) => (
                  <tr key={patient.name}>
                    <td>
                      <strong>{patient.name}</strong>
                      <span>Age {patient.age}</span>
                    </td>
                    <td>{patient.department}</td>
                    <td>{patient.doctor}</td>
                    <td>
                      <span className={`status ${patient.status === 'Checked In' ? 'checked' : patient.status === 'Treatment' ? 'treatment' : 'recovery'}`}>
                        {patient.status}
                      </span>
                    </td>
                    <td>{patient.visits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="bottom-grid">
          <div id="appointments" className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Schedule</p>
                <h3>Today's Schedule</h3>
              </div>
            </div>

            <ul className="appointment-list">
              {appointments.map((appointment, index) => (
                <li key={`${appointment.time}-${index}`}>
                  <div>
                    <strong>{appointment.time}</strong>
                    <span>{appointment.title}</span>
                  </div>
                  <small>{appointment.doctor}</small>
                </li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Booked</p>
                <h3>Booked Patients</h3>
              </div>
            </div>

            <ul className="booked-list">
              {bookedPatients.map((patient, index) => (
                <li key={`${patient.name}-${index}`}>
                  <div>
                    <strong>{patient.name}</strong>
                    <span>{patient.doctor}</span>
                  </div>
                  <div className="booked-meta">
                    <small>{patient.slot}</small>
                    <span className={`mini-badge ${patient.status === 'Confirmed' ? 'confirmed' : 'awaiting'}`}>{patient.status}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div id="doctors" className="panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Team</p>
                <h3>Doctors</h3>
              </div>
            </div>

            <div className="doctor-list">
              <div className="doctor-item">
                <div className="avatar blue">MN</div>
                <div>
                  <strong>Dr. Meera Nair</strong>
                  <span>Cardiologist</span>
                </div>
              </div>
              <div className="doctor-item">
                <div className="avatar green">RI</div>
                <div>
                  <strong>Dr. Rohan Iyer</strong>
                  <span>Neurologist</span>
                </div>
              </div>
              <div className="doctor-item">
                <div className="avatar orange">AR</div>
                <div>
                  <strong>Dr. Ananya Rao</strong>
                  <span>Pediatrician</span>
                </div>
              </div>
            </div>
          </div>

          <div id="billing" className="panel billing-panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Finance</p>
                <h3>Billing Summary</h3>
              </div>
            </div>

            <div className="billing-list">
              <div>
                <span>Collected</span>
                <strong>₹46,800</strong>
              </div>
              <div>
                <span>Pending</span>
                <strong>₹12,400</strong>
              </div>
              <div>
                <span>Insurance</span>
                <strong>₹18,600</strong>
              </div>
            </div>
          </div>
        </section>

        <section className="medicine-grid">
          <div className="panel medicine-panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Pharmacy</p>
                <h3>Medicine Purchase</h3>
              </div>
            </div>

            <form onSubmit={handleMedicinePurchase} className="medicine-form">
              <label>
                Medicine
                <select value={purchaseForm.item} onChange={(event) => setPurchaseForm((prev) => ({ ...prev, item: event.target.value }))}>
                  {medicineStock.map((item) => (
                    <option key={item.name} value={item.name}>{item.name}</option>
                  ))}
                </select>
              </label>

              <label>
                Quantity
                <input type="number" min="1" value={purchaseForm.quantity} onChange={(event) => setPurchaseForm((prev) => ({ ...prev, quantity: event.target.value }))} />
              </label>

              <button type="submit" className="primary-btn full">Add Purchase</button>
            </form>
          </div>

          <div className="panel medicine-panel">
            <div className="panel-header">
              <div>
                <p className="eyebrow">Stock</p>
                <h3>Pharmacy Inventory</h3>
              </div>
            </div>

            <ul className="stock-list">
              {medicineStock.map((item) => (
                <li key={item.name}>
                  <div>
                    <strong>{item.name}</strong>
                    <span>₹{item.rate} / unit</span>
                  </div>
                  <span className="stock-count">{item.qty} pcs</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </div>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
