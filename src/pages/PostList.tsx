import ErrorLabel from '../components/ui/ErrorLabel';
import List from '../components/ui/List';
import Loading from '../components/ui/Loading';
import Row from '../components/ui/Row';
import Typography from '../components/ui/Typography';
import useFetch from '../hooks/useFetch';

interface Post {
	userId: number;
	id: number;
	title: string;
	body: string;
}

function PostList() {
	// asenkron veri çekme işlemleri için useFetch custom hook'unu kullanıyoruz. Bu hook, belirtilen endpoint'ten veri çekmek için fetch API'sini kullanır ve veri, hata ve yüklenme durumlarını yönetir.
	const { data, loading, error } = useFetch<Post[]>('posts');

	if (loading) {
		return <Loading message="Loading posts..." />;
	}

	if (error) {
		return <ErrorLabel message={error} />;
	}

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

	if (data) {
		return <List items={data} renderItem={renderValue} />;
	}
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
