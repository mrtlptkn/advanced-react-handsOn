import { useCallback } from 'react';
import ErrorLabel from '../components/ui/ErrorLabel';
import List from '../components/ui/List';
import Row from '../components/ui/Row';
import Typography from '../components/ui/Typography';
import withSearchableList from '../components/ui/withSearchableList';
import useFetch from '../hooks/useFetch';

interface User {
	id: number;
	name: string;
	username: string;
	email: string;
	phone: string;
	address: { street: string; city: string };
}

// HOC çağrısı component dışında, modül seviyesinde yapılmalı.
// Render içinde çağrılırsa her render'da yeni bir component tipi oluşur ve state (arama kutusu) sürekli sıfırlanır.

// ana componentin renderından etkilenmemesi için componment dışından çağırılır. 
const SearchableList = withSearchableList(List);

// HOC demo: UserList sayfasındaki arama + List yapısının, HOC ile tek component olarak kullanımı.
// Arama state'i, debounce, filtreleme ve boş/loading durumları artık bu sayfada yazılmıyor, HOC içinde.
function HocDemo() {
	const { data, loading, error } = useFetch<User[]>('users');

	const renderUser = useCallback(
		(user: User) => (
			<Row style={{ borderBottom: '1px solid #ccc', padding: '10px 0' }}>
				<Typography style={{ color: 'blue' }} variant="p">
					{user.name}
				</Typography>
				<Typography style={{ color: 'gray' }} variant="p">
					{user.email}
				</Typography>
				<Typography style={{ color: 'gray' }} variant="p">
					{user.address.city}
				</Typography>
			</Row>
		),
		[],
	);

	// searchBy de render'lar arasında referansı sabit olmalı, yoksa HOC içindeki useMemo her render'da yeniden çalışır.
	const searchBy = useCallback(
		(user: User) =>
			`${user.name} ${user.username} ${user.email} ${user.address.city}`,
		[],
	);

	if (error) {
		return <ErrorLabel message={error} />;
	}

	return (
		<>
			<Typography variant="h2">HOC Demo: withSearchableList(List)</Typography>
			<SearchableList
				items={data ?? []}
				renderItem={renderUser}
				searchBy={searchBy}
				searchPlaceholder="İsim, e-posta veya şehir ara..."
				showCount={true}
				loading={loading}
				emptyMessage="Aramanıza uygun kullanıcı bulunamadı."
			/>
		</>
	);
}

export default HocDemo;
