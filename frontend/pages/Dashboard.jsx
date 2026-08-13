import { useAuth } from "../context/AuthContext";

const Dashboard = () => {

    const { user, loading } = useAuth();

    if (loading) {
        return <h2>Checking authentication...</h2>;
    }

    return (
        <div>
            <h1>Dashboard</h1>

            {user && (
                <h2>
                    Welcome, {user.name}
                </h2>
            )}
        </div>
    );
};

export default Dashboard;