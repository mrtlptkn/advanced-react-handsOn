// Todo tipinde verileri apiden çekerek ekranda listeleme, koşullu render işlemleri ve state yönetimi yapacağız. // useState ve useEffect Hook da inceleyelim.
// fetch ile apiden veri çekelim.

import { useEffect, useState } from 'react';

// import '../App.css';

// Interface kullanımı -> API deki DTO lar react da interface ile karşılanır.
interface Todo {
	userId: number;
	id: number;
	title: string;
	completed: boolean;
}

function TodoList() {
	// sayfa yüklendikten hemen sonra veri çektik
	const [todos, setTodos] = useState<Todo[] | undefined>(undefined); // state tipini Todo[] olarak <belirledik className=""></belirledik>
	const [error, setError] = useState<string | null>(null); // hata durumunu yönetmek için state ekledik.
	const [loading, setLoading] = useState<boolean>(true); // yüklenme durumunu yönetmek için state ekledik.

	console.log('...rendering'); // render işlemi her state güncellendiğinde tekrar çalışır. yani veri çekildikten sonra state güncellendiğinde tekrar render olacak.

	useEffect(() => {
		// fetch ile apiden veri çekelim.
		fetch('https://jsonplaceholder.typicode.com/todos')
			.then((response) => response.json()) // format dönüşümü
			.then((data: Todo[]) => {
				// data tipini Todo[] olarak belirledik.
				console.log(data);

				// throw new Error('Simulated error'); // hata simülasyonu

				// veri apiden 2sn geliyor simülasyonu
				setTimeout(() => {
					setTodos(data); // virtual doma render olması için state in güncellenmesi gerekiyor.
					// Yani ilk renderda todos undefined olacak, sonra veri çekildikten sonra state güncellenecek ve tekrar render olacak.
					setLoading(false);
				}, 2000);
			})
			.catch((error) => {
				console.error('Error fetching todos:', error);
				setError('Failed to fetch todos');
				setLoading(false);
			});
	}, []);

	if (loading) {
		return (
			<div
				style={{
					color: 'blue',
					fontWeight: 'bold',
					textAlign: 'center',
					fontSize: '46px',
				}}
			>
				Loading...
			</div>
		);
	}

	if (error) {
		return (
			<div
				style={{
					color: 'red',
					fontWeight: 'bold',
					textAlign: 'center',
					fontSize: '18px',
				}}
			>
				Error: {error}
			</div>
		);
	}

	// Eğer yükleme sorunu yoksa aşağıdaki listeyi render et.
	return (
		<>
			<h1>Todo List</h1>

			<ul>
				{todos &&
					todos.map(
						(
							todo,
							index, // todos bir dizi olduğu için map ile dönüyoruz. ve ekrana render alıncak elementi return ediyoruz.
						) => (
							<li key={todo.id || index}>
								{' '}
								{/* key render maliyeti açısından önemlidir. Liste ile dönerken ihmal etmeyelim */}
								{todo.title} -{' '}
								{todo.completed ? ( // koşullu render
									<span>Completed</span>
								) : (
									<span>Not Completed</span>
								)}
							</li>
						),
					)}
			</ul>
		</>
	);
}

export default TodoList;
