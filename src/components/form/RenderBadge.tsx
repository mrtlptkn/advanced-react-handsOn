type RenderBadgeProps = {
	count: number;
	label?: string;
};

// Formun kaç kez render edildiğini ekranda gösterir.
function RenderBadge({ count, label = 'Render sayısı' }: RenderBadgeProps) {
	return (
		<div
			style={{
				display: 'inline-block',
				padding: '4px 10px',
				borderRadius: 999,
				background: '#fff3cd',
				color: '#664d03',
				fontSize: 13,
				fontWeight: 600,
				marginBottom: 12,
			}}
		>
			{label}: {count}
		</div>
	);
}

export default RenderBadge;
