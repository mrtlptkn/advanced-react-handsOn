import ErrorLabel from '../components/ui/ErrorLabel';
import List from '../components/ui/List';
import Loading from '../components/ui/Loading';
import Row from '../components/ui/Row';
import Typography from '../components/ui/Typography';
import useFetch from '../hooks/useFetch';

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

	if (loading) {
		return <Loading message="Loading users..." />;
	}

	if (error) {
		return <ErrorLabel message={error} />;
	}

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

	if (data) {
		return <List items={data} renderItem={renderValue} />;
	}
}

export default UserList;
