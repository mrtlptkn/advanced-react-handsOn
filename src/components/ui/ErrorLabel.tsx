type ErrorProps = {
	message?: string | null; // ? ile tanımlanan propslar optional olur. yani bu props component çağırılırken verilmeyebilir. eğer verilmezse undefined olur. eğer verilirse string tipinde olmalı.
};

function ErrorLabel({ message }: ErrorProps) {
	return (
		<div
			style={{
				color: 'red',
				fontWeight: 'bold',
				textAlign: 'center',
				fontSize: '18px',
			}}
		>
			Error: {message || 'An error occurred'}
		</div>
	);
}

export default ErrorLabel;
