import type { CSSProperties } from 'react';

// Her iki login formu da aynı görünümü kullansın diye ortak stiller.
export const formStyles = {
	form: {
		display: 'flex',
		flexDirection: 'column',
		gap: 12,
		textAlign: 'left',
	} satisfies CSSProperties,
	field: {
		display: 'flex',
		flexDirection: 'column',
		gap: 4,
	} satisfies CSSProperties,
	label: {
		fontSize: 14,
		fontWeight: 600,
	} satisfies CSSProperties,
	input: (hasError: boolean): CSSProperties => ({
		padding: '8px 10px',
		fontSize: 14,
		borderRadius: 6,
		border: `1px solid ${hasError ? '#d32f2f' : '#999'}`,
		outline: 'none',
	}),
	error: {
		color: '#d32f2f',
		fontSize: 13,
		minHeight: 18, // hata çıkınca layout zıplamasın
	} satisfies CSSProperties,
	actions: {
		display: 'flex',
		gap: 8,
	} satisfies CSSProperties,
	success: {
		padding: 10,
		borderRadius: 6,
		background: '#e6f4ea',
		color: '#1e6b34',
		fontSize: 14,
	} satisfies CSSProperties,
};
