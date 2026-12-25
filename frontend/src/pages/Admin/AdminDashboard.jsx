import { useEffect, useState } from 'react';
import './AdminDashboard.css';
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
// Apne backend ka URL yahan dalein (Local testing ke liye localhost:5000 ya Render URL)
const API_BASE = `${API_BASE_URL}/api/admin`;

const AdminDashboard = () => {
    const [activeTab, setActiveTab] = useState('orders');
    const [stats, setStats] = useState({ totalOrders: 0, totalCars: 0, totalUsers: 0 });
    const [orders, setOrders] = useState([]);
    const [cars, setCars] = useState([]);
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    // Nayi Used Car add karne ke liye state
    const [newCar, setNewCar] = useState({ title: '', brand: '', price: '', year: '', image: '' });

    const token = localStorage.getItem('token');

    useEffect(() => {
        let ignore = false;

        const loadDashboard = async () => {
            try {
                const res = await fetch(`${API_BASE}/dashboard`, {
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
            const res = await fetch(`${API_BASE}/orders/${orderId}/status`, {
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

    // Nayi Car add karna
    const handleAddCar = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(`${API_BASE}/cars`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify(newCar),
            });
            if (res.ok) {
                const savedCar = await res.json();
                setCars([savedCar, ...cars]);
                setNewCar({ title: '', brand: '', price: '', year: '', image: '' });
            }
        } catch {
            alert('Car add karne mein error aaya');
        }
    };

    // Car delete karna
    const handleDeleteCar = async (id) => {
        if (!window.confirm('Kya aap is car ko delete karna chahte hain?')) return;
        try {
            const res = await fetch(`${API_BASE}/cars/${id}`, {
                method: 'DELETE',
                headers: { Authorization: `Bearer ${token}` },
            });
            if (res.ok) {
                setCars(cars.filter((c) => c._id !== id));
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
                <div className="admin-brand">RAHUL MOTORS ADMIN</div>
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
                {/* Sidebar ke sabse neeche add karein */}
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
                        <h4>Total Used Cars</h4>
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
                                        <td>₹{order.totalAmount || order.price || 0}</td>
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
                        <h3>Add New Used Car</h3>
                        <form className="car-form" onSubmit={handleAddCar}>
                            <input
                                type="text"
                                placeholder="Car Name / Model"
                                value={newCar.title}
                                onChange={(e) => setNewCar({ ...newCar, title: e.target.value })}
                                required
                            />
                            <input
                                type="text"
                                placeholder="Brand (e.g., Maruti, Hyundai)"
                                value={newCar.brand}
                                onChange={(e) => setNewCar({ ...newCar, brand: e.target.value })}
                                required
                            />
                            <input
                                type="number"
                                placeholder="Price (₹)"
                                value={newCar.price}
                                onChange={(e) => setNewCar({ ...newCar, price: e.target.value })}
                                required
                            />
                            <input
                                type="number"
                                placeholder="Model Year (e.g., 2021)"
                                value={newCar.year}
                                onChange={(e) => setNewCar({ ...newCar, year: e.target.value })}
                            />
                            <input
                                type="text"
                                placeholder="Image URL"
                                value={newCar.image}
                                onChange={(e) => setNewCar({ ...newCar, image: e.target.value })}
                            />
                            <button type="submit" className="btn-primary">+ Add Car</button>
                        </form>

                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Car</th>
                                    <th>Brand</th>
                                    <th>Price</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {cars.map((car) => (
                                    <tr key={car._id}>
                                        <td>{car.title || car.name}</td>
                                        <td>{car.brand}</td>
                                        <td>₹{car.price}</td>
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
