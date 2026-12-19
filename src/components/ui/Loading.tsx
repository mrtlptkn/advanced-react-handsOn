// Typescript de eğer component için props tanımlamak istiyorsak, type ile props tanımı yapabilir. eğer veri çekiyorsa apidan gelen tipler için ise interface tanımı yaparız.

type LoadingProps = {
	message?: string; // ? ile tanımlanan propslar op
};

function Loading(props: LoadingProps) {
	return (
		<div
			style={{
				color: 'blue',
				fontWeight: 'bold',
				textAlign: 'center',
				fontSize: '18px',
			}}
		>
			{props.message || 'Loading...'}
		</div>
	);
}

export default Loading;
