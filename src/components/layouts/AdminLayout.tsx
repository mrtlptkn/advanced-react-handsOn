import { Link, Outlet } from 'react-router';
import Typography from '../ui/Typography';
import { useLayoutEffect } from 'react';

function AdminLayout() {
	useLayoutEffect(() => {
		document.title = 'Admin';
	}, []);

	return (
		<>
			<Typography variant="h1" style={{ color: 'blue' }}>
				Admin Layout
			</Typography>
			<nav>
				<Link to="users">Admin Users</Link>
			</nav>
			<main>
				<Outlet />
			</main>
		</>
	);
}

export default AdminLayout;
