import { memo } from 'react';

export type ListProps<T> = {
	items: T[];
	style?: React.CSSProperties; // opsiyonel style propsu ile List componentine stil verebiliriz.
	renderItem: (item: T, index: number) => React.ReactNode; // opsiyonel renderItem fonksiyonucomponentler ekleyebiliriz.
};

// List elementi generic bir tipte olduğu için ekrana render edilecek item tipini belirtmek için <T> kullanıyoruz. Bu sayede List componenti farklı tiplerdeki itemleri render edebilir. Örneğin, TodoList componentinde Todo tipinde itemleri render edebiliriz.
// renderItem fonksiyonu, her bir item için nasıl render edileceğini belirler. Bu fonksiyon, item ve index parametrelerini alır ve React.ReactNode tipinde bir değer döndürür. Bu sayede List componenti, farklı tiplerdeki itemleri render etmek için esnek bir yapı sunar.
// renderItem: <div key={index}>{item.title} - {item.body}</div>

function List<T>({ items, renderItem, style }: ListProps<T>) {
	console.log('...rending List');

	//throw new Error('Component Yükleme Hatası');

	return (
		<ul style={{ listStyleType: 'none', padding: 20, ...style }}>
			{items.map((item, index) => (
				<li key={index}>{renderItem(item, index)}</li>
			))}
		</ul>
	);
}
// renderValue function içerisinde generic ifade kullandığımız için List te cast etmezsek derleme hatası alıyorduk bunu kaldırmak için componenti as typeof List; cast ettik.
export default memo(List) as typeof List;

// useState
// useEffect
// useLayoutEffect
// useMemo
// useCallback
// React.Memo
// useRef
