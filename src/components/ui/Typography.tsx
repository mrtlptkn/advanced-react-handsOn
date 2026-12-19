
// Typography.tsx uygulama içerisindeki yazıları
// h1-h6, body, p gibi farklı stillerde göstermek için kullanılan bir React componentidir.

type TypographyProps = {
	variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body' | 'p'; // opsiyonel variant propsu ile Typography componentine stil verebiliriz.
	children: React.ReactNode; // Typography componenti içine herhangi bir React elementi alabilir.
	style?: React.CSSProperties; // opsiyonel style propsu ile Typography componentine stil verebiliriz.
};

// eğer variant propsu verilmezse default olarak 'body' stilini kullanır.

function Typography({ variant = 'body', children, style }: TypographyProps) {
	const getTypographyStyle = () => {
		switch (variant) {
			case 'h1':
				return { fontSize: '32px', fontWeight: 'bold' };
			case 'h2':
				return { fontSize: '28px', fontWeight: 'bold' };
			case 'h3':
				return { fontSize: '24px', fontWeight: 'bold' };
			case 'h4':
				return { fontSize: '20px', fontWeight: 'bold' };
			case 'h5':
				return { fontSize: '16px', fontWeight: 'bold' };
			case 'h6':
				return { fontSize: '14px', fontWeight: 'bold' };
			case 'body':
				return { fontSize: '14px' };
			case 'p':
				return { fontSize: '16px' };
			default:
				return { fontSize: '16px' };
		}
	};

	// -> componente gönderilen stil {color:'red'}
	// variant h2 -> { fontSize: '28px', fontWeight: 'bold', color:red };
	// stil değerini extend etmek için spread operator kullanıyoruz. {...getTypographyStyle(), ...style}
    // Buna intersection type denir. Yani getTypographyStyle() ile gelen stil değerleri ile style propsu ile gelen stil değerlerini birleştiriyoruz. Eğer style propsu verilmezse sadece getTypographyStyle() ile gelen stil değerleri kullanılır.

	return <div style={{ ...getTypographyStyle(), ...style }}>{children}</div>;
}

export default Typography;
