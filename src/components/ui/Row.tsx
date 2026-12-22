// React componenti içine herhangi bir başka react componenti veya HTML elementi alabilmek için React.ReactNode tipini kullanıyoruz.

import { memo } from 'react';

type RowProps = {
	children: React.ReactNode; // Row componenti içine herhangi bir React elementi alabilir.
	style?: React.CSSProperties; // opsiyonel style propsu ile Row componentine stil verebiliriz.
};

// Kapsayıcı bir component olarak kullandık.
// Pure Component örneği: İçerisinde hiç state geçmeyen sadece propslar ile veri geçişi sağlanan UI Kit olarak kullanılan componentler.
// Memo ile componenti memoize ederek sadece propslar güncellendiğinde değişsin şekinde tanımlarız.
// class componentlerde bunu yapmak için PureComponent den extend edebiliriz.
function Row({ children, style }: RowProps) {
	return <div style={style}>{children}</div>;
}

export default memo(Row);
