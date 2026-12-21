import { createBrowserRouter } from 'react-router';
import Typography from '../components/ui/Typography';
import { lazy } from 'react';

// Sayfa ilk açılışında yükleneceği için zaten code split edilmesine gerek yok.
import SiteLayout from '../components/layouts/SiteLayout';

const Counter = lazy(() => import('../components/ui/Counter')); // code-splitting yapmamızı sağlar ve sayfa geç yükleme arkadan yükleme yapar
const LoginFormDemo = lazy(() => import('../pages/LoginFormDemo'));

const PostList = lazy(() => import('../pages/PostList'));

const TodoList = lazy(() => import('../pages/TodoList'));

const UserList = lazy(() => import('../pages/UserList'));

const HocDemo = lazy(() => import('../pages/HocDemo'));

// Ama admin sayfalara ana sayfadan gidilebilir.
const AdminLayout = lazy(() => import('../components/layouts/AdminLayout'));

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
			{
				path: 'hoc-demo',
				element: <HocDemo />,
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
