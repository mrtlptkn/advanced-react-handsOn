import { useEffect, useRef, useState } from 'react';

function Counter() {
	const [count, setCount] = useState(0);
	const previousCount = useRef<number | null>(null);

	useEffect(() => {
		console.log('counter change or first initialization');
		// yani ref ekranda bir önceki state değerini gösterebilmek için kendisi state değişikliği yaratmadığında dolayı bir sonraki state değişimini bekleyecek.
		previousCount.current = count;
	}, [count]);

	return (
		<div>
			<p>Current: {count}</p>
			<p>Previous: {previousCount.current}</p>

			<button onClick={() => setCount((c) => c + 1)}>Increase</button>
		</div>
	);
}

export default Counter;
