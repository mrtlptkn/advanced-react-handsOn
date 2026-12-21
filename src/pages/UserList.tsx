import { useMemo, useState } from 'react';
import ErrorLabel from '../components/ui/ErrorLabel';
import Loading from '../components/ui/Loading';
import Row from '../components/ui/Row';
import Typography from '../components/ui/Typography';
import useDebounce from '../hooks/useDebounce';
import useFetch from '../hooks/useFetch';
import List from '../components/ui/List';

interface User {
	id: number;
	name: string;
	username: string;
	email: string;
	address: {
		street: string;
		suite: string;
		city: string;
		zipcode: string;
		geo: {
			lat: string;
			lng: string;
		};
	};
	phone: string;
	website: string;
	company: {
		name: string;
		catchPhrase: string;
		bs: string;
	};
}

function UserList() {
	const { data, loading, error } = useFetch<User[]>('users');
	const [search, setSearch] = useState('');
	//console.log('...List rendered');
	// 300ms sonra güncellenen bir değer yaptık
	const debouncedSearch = useDebounce(search, 300);

	// filteredData kısmını şuan için memoize edilmediğinden dolayı
	// her bir tuşa bastığımızda içerideki arama algoritması tekrar tekrar çalışır
	// peki burada filter gerçekleşmesi için nasıl bir koşul gerekir.
	// 1. Data -> Sayfa ilk yüklendiğinde gelen datasource güncellenmeli
	// 2. 300 ms sonra debounceSearch değerini değişmesi gerekir.
	// Bu yukarıdaki 2 koşula kadar herhangi bir durumda memoize edilmesi gerekir.

	// const filteredData = () => {
	// 	const term = debouncedSearch.trim().toLowerCase();

	// 	console.log('..filtering');

	// 	return data?.filter(
	// 		(user) =>
	// 			user.name.toLowerCase().includes(term) ||
	// 			user.username.toLowerCase().includes(term) ||
	// 			user.email.toLowerCase().includes(term) ||
	// 			user.address.city.toLowerCase().includes(term),
	// 	);
	// };

	const filteredData = useMemo(() => {
		const term = debouncedSearch.trim().toLowerCase();

		console.log('..filtering');

		return data?.filter(
			(user) =>
				user.name.toLowerCase().includes(term) ||
				user.username.toLowerCase().includes(term) ||
				user.email.toLowerCase().includes(term) ||
				user.address.city.toLowerCase().includes(term),
		);
	}, [data, debouncedSearch]);

	// component function
	// Not: Her bir UserList render aldığında react componenti render ederken component functionların değerini günceller. Bunun sebebi ise JS de functionlarında referans type olarak değerlendirilmesi -> Yani func yeni bir referans değeri alır
	// Bir componentin tekrar render alması için referans değerindeki bir değişiklik yeterlidir.
	// memoisationdaki ama renderValue ve data propslarının referans değerlerini değiştirmeden çalışabilmek. Bir önceki refrans üzerinden çalışmalarını sağlamak. Bir önceki değerlerini önbelleklemek.
	const renderValue = (user: User) => (
		<Row style={{ borderBottom: '1px solid #ccc', padding: '10px 0' }}>
			<Typography style={{ color: 'blue' }} variant="p">
				{user.name}
			</Typography>
			<Typography style={{ color: 'gray' }} variant="p">
				Phone: {user.phone}
			</Typography>
			<Typography style={{ color: 'gray' }} variant="p">
				Address: {user.address.street} - {user.address.city}
			</Typography>
		</Row>
	);

	if (loading) {
		return <Loading message="Loading users..." />;
	}

	if (error) {
		return <ErrorLabel message={error} />;
	}

	if (data) {
		return (
			<>
				<input onChange={(e) => setSearch(e.target.value)} />
				<hr />
				<List items={filteredData as User[]} renderItem={renderValue} />
				{/* <List items={filteredData() as User[]} renderItem={renderValue} />; */}
			</>
		);
	}
}

export default UserList;
