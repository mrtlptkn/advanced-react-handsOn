import { lazy, Suspense } from 'react';
import ErrorBoundary from '../components/ui/ErrorBoundary';
import type List from '../components/ui/List';
import Loading from '../components/ui/Loading';
import Row from '../components/ui/Row';
import Typography from '../components/ui/Typography';
import useFetch from '../hooks/useFetch';
import ErrorLabel from '../components/ui/ErrorLabel';
// component ağır veri çekme işlemi sonrasında yüklenen bir component ise ve loading gibi durumları göz ardı ettiyse bu tarz componentlerin UI doğru bir şekilde render edilebilmesi için <Suspense> component kullnılmalıdır.
// Suspense verinin çözülüp sayfanın yüklemeye hazır olduğu ana göre render alınmasını sağlar.
// lazy() generic <T> bilgisini kaybettiği için (items: unknown[]) olarak tiplenir; type-only import ile List'in generic tipini geri veriyoruz (derlemede silinir, bundle'a eklenmez).
const ListComponent = lazy(
	() => import('../components/ui/List'),
) as unknown as typeof List;

interface Post {
	userId: number;
	id: number;
	title: string;
	body: string;
}

function PostList() {
	// asenkron veri çekme işlemleri için useFetch custom hook'unu kullanıyoruz. Bu hook, belirtilen endpoint'ten veri çekmek için fetch API'sini kullanır ve veri, hata ve yüklenme durumlarını yönetir.
	const { data } = useFetch<Post[]>('posts');

	// if (loading) {
	// 	return <Loading message="Loading posts..." />;
	// }

	// if (error) {
	// 	return <ErrorLabel message={error} />;
	// }

	// render fonksiyonu ister.
	const renderValue = (post: Post) => (
		<Row style={{ borderBottom: '1px solid #ccc', padding: '10px 0' }}>
			<Typography style={{ color: 'blue' }} variant="h3">
				{post.title}
			</Typography>
			<Typography style={{ color: 'gray' }} variant="p">
				{post.body}
			</Typography>
		</Row>
	);

	if (!data) {
		return <Loading message="Loading posts..." />;
	}

	// <Loading message="Loading list component..." /> -> render edilme asenkron olarak yükleme anında ne göstereceğim kısmı
	// Componenti component açıldıktan sonra yüklemek için Suspense sarmalamamız gerek.
	// List componenti açılış için diğer alt componentlerin doma mount olmasını beklemez.
	// List componenti doma sonradan mount olur.
	// Dashbaord üzerinde chats gibi ağır raporlar varsa bunlar için düşünülebilir.
	// Not: Test etmek için disable:Cache ve Slow 4G network ayarını açıp. List Chunk yüklendiğini gözlemeleyiniz.
	// lazy ile List componente build işlemini ayrı bir chunk olarak oluştu.

	// Chunk yüklenirken hata olursa (network vs.) ErrorBoundary hatayı yakalar ve ErrorLabel gösterir.
	// ErrorBoundary Suspense'in dışında olmalı ki Suspense altındaki yükleme hataları yakalanabilsin.
	return (
		<ErrorBoundary fallback={<ErrorLabel message={'Yükleme Hatası'} />}>
			<Suspense fallback={<Loading message="Loading list component..." />}>
				<ListComponent items={data} renderItem={renderValue} />
			</Suspense>
		</ErrorBoundary>
	);
}

export default PostList;

// UserList Component açalım
// useFetch kullanarak yapalım
// https://jsonplaceholder.typicode.com/users (endpoint)
// User ile ilgili interface tanımlayalım
// user listesindeki tüm alanlar olsun
// renderValue fonksiyonu ile user listesini render edelim
// < user: {user.name} > render as p
// < phone: {user.phone} > render as p
// < address: {user.address.street} - {user.address.city} > render as p
// main ts dosyasında UserList componentini render edelim
