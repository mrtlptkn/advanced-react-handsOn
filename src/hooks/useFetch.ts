import { useEffect, useState } from 'react';

// const {data, error, loading} = useFetch<Todo[]>('todos');
// https://jsonplaceholder.typicode.com/todos
// https://jsonplaceholder.typicode.com/posts
// Vite ile birlikte gelen import.meta.env özelliği, uygulamanızın çalışma zamanında erişebileceğiniz ortam değişkenlerini sağlar. Bu değişkenler, Vite tarafından derleme sırasında otomatik olarak sağlanır ve genellikle VITE_ öneki ile başlar. Örneğin, VITE_JSONPLACEHOLDER_API_BASEURL gibi bir değişken tanımlayabilir ve bunu uygulamanızda kullanabilirsiniz.

// Custom Hook

function useFetch<T>(endpoint: string) {
	const [data, setData] = useState<T | null>(null);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState<boolean>(true);

	console.log(
		'useFetch hook called with endpoint:',
		`${import.meta.env.VITE_JSONPLACEHOLDER_API_BASEURL}/${endpoint}`,
	); // hangi endpoint ile veri çekildiğini görmek için log ekledik.

	useEffect(() => {
		fetch(`${import.meta.env.VITE_JSONPLACEHOLDER_API_BASEURL}/${endpoint}`)
			.then((response) => response.json())
			.then((data: T) => {
				console.log(data);

				//throw new Error('Simulated error'); // hata simülasyonu

				setTimeout(() => {
					setData(data);
					setLoading(false);
				}, 2000);
			})
			.catch((error) => {
				console.error('Error fetching data:', error);
				setError('Failed to fetch data');
				setLoading(false);
			});
	}, [endpoint]); // endpoint değiştiğinde useEffect tekrar çalışacak. Yani farklı bir endpoint ile veri çekmek istersek, bu hook'u tekrar kullanabiliriz.

	return { data, error, loading };
}

export default useFetch;
