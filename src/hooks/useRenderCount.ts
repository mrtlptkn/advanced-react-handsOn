import { useRef } from 'react';

// Componentin kaç kez render edildiğini döner.
// useRef değeri render'lar arasında korur ve değiştiğinde yeniden render tetiklemez.
// Bu yüzden sayaç artışı kendi başına ekstra bir render'a sebep olmaz.
function useRenderCount(): number {
	const renderCount = useRef(0);
	renderCount.current += 1;
	return renderCount.current;
}

export default useRenderCount;
