// aram işlemlerinde belirli bir ms sonrasında arama işlemini gerçekleştirip
// o sırada kullanıcın klavye hızına göre tepki vermesini sağlamak
// serverside aramalarda ise api ye gereksiz istek atıp, rate limit takılmayı engellemek
// network üzerinde gereksiz bir trafik oluşmasını engellemek

import { useEffect, useRef, useState } from 'react';

function useDebounce<T>(value: T, delay: number) {
	const [debounceValue, setDebounceValue] = useState<T>(value);

	// eslint-disable-next-line @typescript-eslint/no-explicit-any
	const timerRef = useRef<any>(null);
	// useEffect(() => {
	// 	return () => {
	// 		console.log('clean up');
	// 	};
	// }, []);

	useEffect(() => {
		// value geciklemeli set edeceğiz

		timerRef.current = setTimeout(() => {
			setDebounceValue(value);
		}, delay);

		// eğer useDebounce kullandığım component domdan çıkarsa aşağıdaki cleaup function tetiklenir ve timeout referansı browserdan kaldırılır.
		// Interval ve Timeout, Socket, Subcription gibi örnekler ile çalışırken clean up function yazmayı unutmayalım.
		// c# daki using ve Idisposable yapısına benzer
		return () => {
			// cleanup function
			clearTimeout(timerRef.current);
		};
	}, [value, delay]);

	return debounceValue;
}

export default useDebounce;
