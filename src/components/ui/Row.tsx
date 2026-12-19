// React componenti içine herhangi bir başka react componenti veya HTML elementi alabilmek için React.ReactNode tipini kullanıyoruz.

type RowProps = {
	children: React.ReactNode; // Row componenti içine herhangi bir React elementi alabilir.
	style?: React.CSSProperties; // opsiyonel style propsu ile Row componentine stil verebiliriz.
};

// Kapsayıcı bir component olarak kullandık.
function Row({ children, style }: RowProps) {
	return <div style={style}>{children}</div>;
}

export default Row;
