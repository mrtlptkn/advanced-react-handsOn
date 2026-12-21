import { Link, Outlet } from 'react-router';
import Typography from '../ui/Typography';

function SiteLayout() {
	return (
		<>
			<Typography
				variant="h1"
				style={{ color: 'CaptionText', textAlign: 'center' }}
			>
				Welcome to the React App!
			</Typography>
			<nav
				style={{
					display: 'flex',
					flexDirection: 'row',
					justifyContent: 'center',
					padding: 5,
					margin: 5,
				}}
			>
				<Link style={{ padding: 5 }} to="/users">
					Users
				</Link>{' '}
				<Link style={{ padding: 5 }} to="/posts">
					Posts
				</Link>{' '}
				<Link style={{ padding: 5 }} to="/todos">
					Todos
				</Link>{' '}
				<Link style={{ padding: 5 }} to="/useRefDemo">
					Use Ref Demo
				</Link>{' '}
				<Link style={{ padding: 5 }} to="/login-forms">
					Login Forms
				</Link>{' '}
				<Link style={{ padding: 5 }} to="/hoc-demo">
					HOC Demo
				</Link>{' '}
			</nav>
			<main>
				<Outlet />
				{/* içeriğin dinamik olarak yüklendiği bölge */}
				{/* outlet koyduğumuz yere ilgili routelar yüklenir. */}
			</main>
		</>
	);
}

export default SiteLayout;
