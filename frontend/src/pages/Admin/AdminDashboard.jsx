import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../../config/api';
import './AdminDashboard.css';

const ADMIN_API = `${API_BASE_URL}/api/admin`;
const formatPrice = (price) => `₹${Number(price || 0).toLocaleString('en-IN')}`;

const initialCarState = {
    name: '',
    variant: '',
    year: '2022',
    km: '',
    fuel: 'Petrol',
    transmission: 'Manual',
    owners: '1',
    price: '',
    description: '',
};

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('orders');
    const [stats, setStats] = useState({ totalOrders: 0, totalCars: 0, totalUsers: 0 });
    const [orders, setOrders] = useState([]);
    const [cars, setCars] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [submittingCar, setSubmittingCar] = useState(false);

    // Edit mode aur multiple images track karne ke liye states
    const [editingCarId, setEditingCarId] = useState(null);
    const [imageFiles, setImageFiles] = useState([]);
    const [carForm, setCarForm] = useState(initialCarState);

    const token = localStorage.getItem('token');

    useEffect(() => {
        let ignore = false;

        const loadDashboard = async () => {
            try {
                const res = await fetch(`${ADMIN_API}/dashboard`, {
                    cache: 'no-store',
                    headers: { Authorization: `Bearer ${token}` },
                });
                if (!res.ok) throw new Error('Access Denied! Sirf Admin hi yeh data dekh sakta hai.');
                const data = await res.json();

                if (!ignore) {
                    setStats(data.stats || {});
                    setOrders(data.orders || []);
                    setCars(data.cars || []);
                    setUsers(data.users || []);
                }
            } catch (err) {
                if (!ignore) setError(err.message);
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        loadDashboard();
        return () => { ignore = true; };
    }, [token]);

    const handleStatusChange = async (orderId, newStatus) => {
        try {
            const res = await fetch(`${ADMIN_API}/orders/${orderId}/status`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ status: newStatus }),
            });
            if (res.ok) {
                setOrders((prev) =>
                    prev.map((o) => (o._id === orderId ? { ...o, status: newStatus } : o))
                );
            }
        } catch {
            alert('Status update nahi ho paya');
        }
    };

    const handleEditClick = (car) => {
        setEditingCarId(car._id);
        setCarForm({
            name: car.name || car.title || '',
            variant: car.variant || car.brand || '',
            year: car.year || '2022',
            km: car.km || '',
            fuel: car.fuel || 'Petrol',
            transmission: car.transmission || 'Manual',
            owners: String(car.owners || '1'),
            price: car.price || '',
            description: car.description || '',
        });
        setImageFiles([]);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleCancelEdit = () => {
        setEditingCarId(null);
        setCarForm(initialCarState);
        setImageFiles([]);
    };
    // Add (POST) ya Update (PUT) dono handle karega (Multiple Images ke saath)
    const handleSaveCar = async (e) => {
        e.preventDefault();
        setSubmittingCar(true);

        try {
            const formPayload = new FormData();
            formPayload.append('name', carForm.name.trim());
            formPayload.append('variant', carForm.variant.trim() || 'Standard');
            formPayload.append('year', carForm.year);
            formPayload.append('km', carForm.km);
            formPayload.append('fuel', carForm.fuel);
            formPayload.append('transmission', carForm.transmission);
            formPayload.append('owners', carForm.owners);
            formPayload.append('price', carForm.price);
            formPayload.append('description', carForm.description.trim());

            if (imageFiles.length > 0) {
                imageFiles.forEach((file) => {
                    formPayload.append('images', file);
                });
            }

            const url = editingCarId
                ? `${ADMIN_API}/cars/${editingCarId}`
                : `${ADMIN_API}/cars`;
            const method = editingCarId ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { Authorization: `Bearer ${token}` },
                body: formPayload,
            });

            const savedCar = await res.json();
            if (!res.ok) {
                throw new Error(savedCar.message || 'Operation failed');
            }

            if (editingCarId) {
                setCars((prev) => prev.map((c) => (c._id === editingCarId ? savedCar : c)));
                alert('Car details update ho gayi!');
            } else {
                setCars((prev) => [savedCar, ...prev]);
                setStats((prev) => ({ ...prev, totalCars: (prev.totalCars || 0) + 1 }));
                alert('Nayi car add ho gayi!');
            }

            setEditingCarId(null);
            setImageFiles([]);
            setCarForm(initialCarState);
            e.target.reset();
        } catch (err) {
            alert(err.message || 'Error saving car');
        } finally {
            setSubmittingCar(false);
        }
    };

    const handleDeleteCar = async (id) => {
        if (!window.confirm('Kya aap is car ko delete karna chahte hain?')) return;
        try {
            const res = await fetch(`${ADMIN_API}/cars/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                setCars((prev) => prev.filter((c) => c._id !== id));
                setStats((prev) => ({ ...prev, totalCars: Math.max(0, (prev.totalCars || 1) - 1) }));
                if (editingCarId === id) handleCancelEdit();
            }
        } catch {
            alert('Delete nahi ho paya');
        }
    };

    if (loading) return <div style={{ padding: '40px' }}>Secured Admin Dashboard Load Ho Raha Hai...</div>;
    if (error) return <div style={{ padding: '40px', color: 'red', fontWeight: 'bold' }}>{error}</div>;
    return (
        <div className="admin-layout">
            <aside className="admin-sidebar">
                <div className="admin-brand">ADMIN DASHBOARD</div>
                <button
                    className={`admin-nav-btn ${activeTab === 'orders' ? 'active' : ''}`}
                    onClick={() => setActiveTab('orders')}
                >
                    📦 Manage Orders
                </button>
                <button
                    className={`admin-nav-btn ${activeTab === 'cars' ? 'active' : ''}`}
                    onClick={() => setActiveTab('cars')}
                >
                    🚗 Manage Used Cars
                </button>
                <button
                    className={`admin-nav-btn ${activeTab === 'users' ? 'active' : ''}`}
                    onClick={() => setActiveTab('users')}
                >
                    👥 Registered Users
                </button>
                <button
                    className="admin-nav-btn"
                    style={{ marginTop: 'auto', backgroundColor: '#7f1d1d', color: '#ffffff' }}
                    onClick={() => {
                        localStorage.removeItem('token');
                        localStorage.removeItem('user');
                        window.location.href = '/login';
                    }}
                >
                    🚪 Logout
                </button>
            </aside>

            <main className="admin-main">
                <div className="admin-header">
                    <h2>Admin Control Panel</h2>
                    <span>Welcome, Rahul Motors</span>
                </div>

                <div className="admin-stats">
                    <div className="stat-box">
                        <h4>Total Orders</h4>
                        <p>{stats.totalOrders}</p>
                    </div>
                    <div className="stat-box">
                        <h4>Total DB Used Cars</h4>
                        <p>{stats.totalCars}</p>
                    </div>
                    <div className="stat-box">
                        <h4>Total Customers</h4>
                        <p>{stats.totalUsers}</p>
                    </div>
                </div>

                {activeTab === 'orders' && (
                    <div className="admin-card">
                        <h3>All Orders &amp; Status Control</h3>
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Order ID</th>
                                    <th>Customer</th>
                                    <th>Amount</th>
                                    <th>Status</th>
                                    <th>Update Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {orders.map((order) => (
                                    <tr key={order._id}>
                                        <td>#{order._id.slice(-6).toUpperCase()}</td>
                                        <td>{order.customerName || order.name || 'Customer'}</td>
                                        <td>{formatPrice(order.totalAmount || order.price)}</td>
                                        <td><strong>{order.status || 'Order Placed'}</strong></td>
                                        <td>
                                            <select
                                                className="status-select"
                                                value={order.status || 'Pending'}
                                                onChange={(e) => handleStatusChange(order._id, e.target.value)}
                                            >
                                                <option value="Pending">Pending</option>
                                                <option value="Confirmed">Confirmed</option>
                                                <option value="Completed">Completed</option>
                                                <option value="Cancelled">Cancelled</option>
                                            </select>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                {/* TAB 2: USED CARS */}
                {activeTab === 'cars' && (
                    <div className="admin-card">
                        <h3>{editingCarId ? 'Edit Used Car Details' : 'Add New Used Car'}</h3>
                        <form className="car-form" onSubmit={handleSaveCar}>
                            <input
                                type="text"
                                placeholder="Car Name (e.g., Maruti Swift)"
                                value={carForm.name}
                                onChange={(e) => setCarForm({ ...carForm, name: e.target.value })}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Variant (e.g., VXI, ZXI+)"
                                value={carForm.variant}
                                onChange={(e) => setCarForm({ ...carForm, variant: e.target.value })}
                                required
                            />
                            <input
                                type="number"
                                placeholder="Model Year (e.g., 2022)"
                                value={carForm.year}
                                onChange={(e) => setCarForm({ ...carForm, year: e.target.value })}
                                required
                            />
                            <input
                                type="number"
                                placeholder="KM Driven (e.g., 35000)"
                                value={carForm.km}
                                onChange={(e) => setCarForm({ ...carForm, km: e.target.value })}
                                required
                            />
                            <select
                                value={carForm.fuel}
                                onChange={(e) => setCarForm({ ...carForm, fuel: e.target.value })}
                            >
                                <option value="Petrol">Petrol</option>
                                <option value="Diesel">Diesel</option>
                                <option value="CNG">CNG</option>
                            </select>
                            <select
                                value={carForm.transmission}
                                onChange={(e) => setCarForm({ ...carForm, transmission: e.target.value })}
                            >
                                <option value="Manual">Manual</option>
                                <option value="Automatic">Automatic</option>
                            </select>
                            <select
                                value={carForm.owners}
                                onChange={(e) => setCarForm({ ...carForm, owners: e.target.value })}
                            >
                                <option value="1">1st Owner</option>
                                <option value="2">2nd Owner</option>
                                <option value="3">3rd Owner</option>
                            </select>
                            <input
                                type="number"
                                placeholder="Asking Price (₹)"
                                value={carForm.price}
                                onChange={(e) => setCarForm({ ...carForm, price: e.target.value })}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Short Description (Optional)"
                                value={carForm.description}
                                onChange={(e) => setCarForm({ ...carForm, description: e.target.value })}
                            />
                            <div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    multiple
                                    onChange={(e) => setImageFiles(Array.from(e.target.files || []))}
                                />
                                {imageFiles.length > 0 && (
                                    <div style={{ fontSize: '12px', color: '#10b981', marginTop: '4px' }}>
                                        {imageFiles.length} photo(s) selected
                                    </div>
                                )}
                            </div>
                            <div style={{ display: 'flex', gap: '8px' }}>
                                <button type="submit" className="btn-primary" disabled={submittingCar}>
                                    {submittingCar
                                        ? 'Saving...'
                                        : editingCarId
                                            ? 'Save Changes'
                                            : '+ Add Car'}
                                </button>
                                {editingCarId && (
                                    <button
                                        type="button"
                                        onClick={handleCancelEdit}
                                        style={{ padding: '8px 14px', borderRadius: '6px', cursor: 'pointer' }}
                                    >
                                        Cancel
                                    </button>
                                )}
                            </div>
                        </form>

                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Photo</th>
                                    <th>Car &amp; Variant</th>
                                    <th>Specs</th>
                                    <th>Price</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cars.map((car) => (
                                    <tr key={car._id}>
                                        <td>
                                            {car.image ? (
                                                <div>
                                                    <img
                                                        src={car.image}
                                                        alt={car.name || car.title}
                                                        style={{ width: '60px', height: '42px', objectFit: 'cover', borderRadius: '4px' }}
                                                    />
                                                    {car.images?.length > 1 && (
                                                        <div style={{ fontSize: '11px', color: '#9ca3af' }}>
                                                            +{car.images.length - 1} more
                                                        </div>
                                                    )}
                                                </div>
                                            ) : (
                                                <span>No Img</span>
                                            )}
                                        </td>
                                        <td>
                                            <strong>{car.name || car.title}</strong>
                                            <div style={{ fontSize: '12px', color: '#9ca3af' }}>
                                                {car.variant || car.brand || 'Standard'}
                                            </div>
                                        </td>
                                        <td>
                                            {car.year} • {Number(car.km || 0).toLocaleString('en-IN')} km • {car.fuel || 'Petrol'} • {car.transmission || 'Manual'}
                                        </td>
                                        <td><strong>{formatPrice(car.price)}</strong></td>
                                        <td>
                                            <div style={{ display: 'flex', gap: '8px' }}>
                                                <button
                                                    type="button"
                                                    className="btn-primary"
                                                    onClick={() => handleEditClick(car)}
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    type="button"
                                                    className="btn-danger"
                                                    onClick={() => handleDeleteCar(car._id)}
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* TAB 3: USERS */}
                                {/* TAB 3: USERS */}
                {activeTab === 'users' && (
                    <div className="admin-card">
                        <h3>Registered Users</h3>
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Phone</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((u) => (
                                    <tr key={u._id}>
                                        <td><strong>{u.name}</strong></td>
                                        <td>{u.phone || u.mobile || 'N/A'}</td>
                                        <td>{u.email}</td>
                                        <td>{u.role}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

            </main>
        </div>
    );
};

export default AdminDashboard;

