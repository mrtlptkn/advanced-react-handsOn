import { useEffect, useLayoutEffect, useState } from 'react';
import reactLogo from './assets/react.svg';
import viteLogo from '/vite.svg';
import './App.css';

function App() {
	const [count, setCount] = useState(0);
	console.log('App component rendered');

	useLayoutEffect(() => {
		// sayfada tasarımsal bir şey varsa ve onu değiştirmek istiyorsak useLayoutEffect kullanılır
		// sayfanın ilk yüklenmesinde çalışır ve DOM güncellenmeden önce çalışır
		// useEffect ise DOM güncellendikten sonra çalışır
		console.log('useLayoutEffect called');
		document.title = `Count: ${count}`;
		document.body.style.backgroundColor = 'lightblue';
	}, [count]); // [] boş dependecy ise sayfa ilk yüklendiğinde 1 kez çalışır.

	// state değişimini yakalamak istiyoruz
	// updating anı
	useEffect(() => {
		// COMPONENTE apiden veri çekmek istiyorsa
		console.log('Count state changed:', count);
	}, [count]); // [state degiskenleri] değiştiğinde takip etmek için dependency array kullanılır. Eğer boş bırakılırsa sadece component mount olduğunda çalışır.

	return (
		<>
			<div>
				<a href="https://vitejs.dev" target="_blank">
					<img src={viteLogo} className="logo" alt="Vite logo" />
				</a>
				<a href="https://react.dev" target="_blank">
					<img src={reactLogo} className="logo react" alt="React logo" />
				</a>
			</div>
			<h1>Vite + React</h1>
			<div className="card">
				<button
					onClick={() => {
						setCount((count) => count + 1);
						console.log('Count state:', count);
					}}
				>
					count is {count}
				</button>
				<p>
					Edit <code>src/App.tsx</code> and save to test HMR
				</p>
			</div>
			<p className="read-the-docs">
				Click on the Vite and React logos to learn more
			</p>
		</>
	);
}

export default App;
