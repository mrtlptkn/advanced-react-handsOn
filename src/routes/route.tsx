import { createBrowserRouter } from 'react-router';
import SiteLayout from '../components/layouts/SiteLayout';
import AdminLayout from '../components/layouts/AdminLayout';
import Typography from '../components/ui/Typography';
import UserList from '../pages/UserList';
import TodoList from '../pages/TodoList';
import PostList from '../pages/PostList';
import Counter from '../components/ui/Counter';
import LoginFormDemo from '../pages/LoginFormDemo';

// browser tabanlı yönlendirme desteği için createBrowserRouter function kullandık
// Browserda reload olmadan ilgili linklerin açılması için ve linklere bağlı componentlerin render alması için <Link> componenti ile uygulama için linklerimizi tanımlıyoruz

const routes = createBrowserRouter([
	{
		path: '/',
		// ilk açılışta anasayfa olarak kullanacağız
		// Burası childrenlar için ortak bir arayüz haline gelsin.
		element: <SiteLayout />,
		children: [
			{
				path: 'users',
				element: <UserList />,
			},
			{
				path: 'todos',
				element: <TodoList />,
			},
			{
				path: 'posts',
				element: <PostList />,
			},
			{
				path: 'useRefDemo',
				element: <Counter />,
			},
			{
				path: 'login-forms',
				element: <LoginFormDemo />,
			},
		],
	},
	{
		path: '/admin',
		element: <AdminLayout />,
		children: [
			{
				path: 'users',
				element: (
					<>
						<Typography style={{ margin: 5, padding: 5 }} variant="h2">
							Admin Users Page
						</Typography>{' '}
					</>
				),
			},
		],
	},
]);

export default routes;
