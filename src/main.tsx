import ReactDOM from 'react-dom/client';
// import './index.css';
import { RouterProvider } from 'react-router';
import routes from './routes/route.tsx';

// artık uygulama için bir render alacaksan bunu RouterProvider componenti ile gelen path isteğine göre sayfaları doma dinamik olarak yükleyecek render edecek şekilde yap.
// Dinamik olarak path karşılık gelen componentlerin bulunmasından sorumlu servis ise React Router paketinden gelen RouterProvider componentidir.

ReactDOM.createRoot(document.getElementById('root')!).render(
	<RouterProvider router={routes} />,
);
