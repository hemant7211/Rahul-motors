import { useEffect, useState } from 'react';
import { API_BASE_URL } from '../../config/api';
import './AdminDashboard.css';

const ADMIN_API = `${API_BASE_URL}/api/admin`;
const USED_CARS_API = `${API_BASE_URL}/api/used-cars`;

const formatPrice = (price) => `₹${Number(price || 0).toLocaleString('en-IN')}`;

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('orders');
    const [stats, setStats] = useState({ totalOrders: 0, totalCars: 0, totalUsers: 0 });
    const [orders, setOrders] = useState([]);
    const [cars, setCars] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [submittingCar, setSubmittingCar] = useState(false);

    // UsedCars.jsx ke exact schema ke hisaab se state
    const [imageFile, setImageFile] = useState(null);
    const [newCar, setNewCar] = useState({
        name: '',
        variant: '',
        year: '2022',
        km: '',
        fuel: 'Petrol',
        transmission: 'Manual',
        owners: '1',
        price: '',
        description: '',
    });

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

        return () => {
            ignore = true;
        };
    }, [token]);

    // Order status update karna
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

    // Nayi Car add karna (Same FormData + Cloudinary endpoint as UsedCars.jsx)
    const handleAddCar = async (e) => {
        e.preventDefault();
        setSubmittingCar(true);

        try {
            const formPayload = new FormData();
            formPayload.append('name', newCar.name.trim());
            formPayload.append('variant', newCar.variant.trim() || 'Standard');
            formPayload.append('year', newCar.year);
            formPayload.append('km', newCar.km);
            formPayload.append('fuel', newCar.fuel);
            formPayload.append('transmission', newCar.transmission);
            formPayload.append('owners', newCar.owners);
            formPayload.append('price', newCar.price);
            formPayload.append('description', newCar.description.trim());

            if (imageFile) {
                formPayload.append('image', imageFile);
            }

            const res = await fetch(USED_CARS_API, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                },
                body: formPayload,
            });

            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || 'Car add karne mein error aaya');
            }

            const savedCar = data.car || data;
            setCars((prev) => [savedCar, ...prev]);
            setStats((prev) => ({ ...prev, totalCars: (prev.totalCars || 0) + 1 }));

            // Reset form
            setImageFile(null);
            e.target.reset();
            setNewCar({
                name: '',
                variant: '',
                year: '2022',
                km: '',
                fuel: 'Petrol',
                transmission: 'Manual',
                owners: '1',
                price: '',
                description: '',
            });

            alert('Car successfully add ho gayi aur Used Cars page par live hai!');
        } catch (err) {
            alert(err.message || 'Car add karne mein error aaya');
        } finally {
            setSubmittingCar(false);
        }
    };

    // Car delete karna (Same endpoint as UsedCars.jsx)
    const handleDeleteCar = async (id) => {
        if (!window.confirm('Kya aap is car ko delete karna chahte hain?')) return;
        try {
            const res = await fetch(`${USED_CARS_API}/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                setCars((prev) => prev.filter((c) => c._id !== id));
                setStats((prev) => ({ ...prev, totalCars: Math.max(0, (prev.totalCars || 1) - 1) }));
            } else {
                const data = await res.json();
                alert(data.message || 'Delete nahi ho paya');
            }
        } catch {
            alert('Delete nahi ho paya');
        }
    };

    if (loading) return <div style={{ padding: '40px' }}>Secured Admin Dashboard Load Ho Raha Hai...</div>;
    if (error) return <div style={{ padding: '40px', color: 'red', fontWeight: 'bold' }}>{error}</div>;

    return (
        <div className="admin-layout">
            {/* Left Sidebar */}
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

            {/* Main Content */}
            <main className="admin-main">
                <div className="admin-header">
                    <h2>Admin Control Panel</h2>
                    <span>Welcome, Rahul Motors</span>
                </div>

                {/* Summary Cards */}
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

                {/* TAB 1: ORDERS */}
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
                        <h3>Add New Used Car (Synced with Used Cars Page)</h3>
                        <form className="car-form" onSubmit={handleAddCar}>
                            <input
                                type="text"
                                placeholder="Car Name (e.g., Maruti Swift)"
                                value={newCar.name}
                                onChange={(e) => setNewCar({ ...newCar, name: e.target.value })}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Variant (e.g., VXI, ZXI+)"
                                value={newCar.variant}
                                onChange={(e) => setNewCar({ ...newCar, variant: e.target.value })}
                                required
                            />
                            <input
                                type="number"
                                placeholder="Model Year (e.g., 2022)"
                                value={newCar.year}
                                onChange={(e) => setNewCar({ ...newCar, year: e.target.value })}
                                required
                            />
                            <input
                                type="number"
                                placeholder="KM Driven (e.g., 35000)"
                                value={newCar.km}
                                onChange={(e) => setNewCar({ ...newCar, km: e.target.value })}
                                required
                            />
                            <select
                                value={newCar.fuel}
                                onChange={(e) => setNewCar({ ...newCar, fuel: e.target.value })}
                            >
                                <option value="Petrol">Petrol</option>
                                <option value="Diesel">Diesel</option>
                                <option value="CNG">CNG</option>
                            </select>
                            <select
                                value={newCar.transmission}
                                onChange={(e) => setNewCar({ ...newCar, transmission: e.target.value })}
                            >
                                <option value="Manual">Manual</option>
                                <option value="Automatic">Automatic</option>
                            </select>
                            <select
                                value={newCar.owners}
                                onChange={(e) => setNewCar({ ...newCar, owners: e.target.value })}
                            >
                                <option value="1">1st Owner</option>
                                <option value="2">2nd Owner</option>
                                <option value="3">3rd Owner</option>
                            </select>
                            <input
                                type="number"
                                placeholder="Asking Price (₹)"
                                value={newCar.price}
                                onChange={(e) => setNewCar({ ...newCar, price: e.target.value })}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Short Description (Optional)"
                                value={newCar.description}
                                onChange={(e) => setNewCar({ ...newCar, description: e.target.value })}
                            />
                            <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                            />
                            <button type="submit" className="btn-primary" disabled={submittingCar}>
                                {submittingCar ? 'Uploading...' : '+ Add Car'}
                            </button>
                        </form>

                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Photo</th>
                                    <th>Car &amp; Variant</th>
                                    <th>Specs</th>
                                    <th>Price</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cars.map((car) => (
                                    <tr key={car._id}>
                                        <td>
                                            {car.image ? (
                                                <img
                                                    src={car.image}
                                                    alt={car.name}
                                                    style={{ width: '60px', height: '42px', objectFit: 'cover', borderRadius: '4px' }}
                                                />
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
                                            <button className="btn-danger" onClick={() => handleDeleteCar(car._id)}>
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}

                {/* TAB 3: USERS */}
                {activeTab === 'users' && (
                    <div className="admin-card">
                        <h3>Registered Users</h3>
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((u) => (
                                    <tr key={u._id}>
                                        <td>{u.name}</td>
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
