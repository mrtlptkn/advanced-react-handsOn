import ControlledLoginForm from '../components/form/ControlledLoginForm';
import UncontrolledLoginForm from '../components/form/UncontrolledLoginForm';
import Typography from '../components/ui/Typography';

const cardStyle: React.CSSProperties = {
	flex: '1 1 320px',
	maxWidth: 420,
	padding: 20,
	border: '1px solid #ccc',
	borderRadius: 10,
};

// İki formu yan yana koyarak aynı girişlerde render sayılarının nasıl ayrıştığını gösterir.
// Her form kendi state'ini yönettiği için biri render alırken diğeri etkilenmez.
function LoginFormDemo() {
	return (
		<>
			<Typography variant="h2" style={{ textAlign: 'center', margin: 10 }}>
				Controlled vs Uncontrolled Login Form
			</Typography>
			<Typography
				variant="p"
				style={{ textAlign: 'center', color: 'gray', marginBottom: 20 }}
			>
				Her iki forma da yazı yazın ve render sayılarını karşılaştırın.
			</Typography>

			<div
				style={{
					display: 'flex',
					flexWrap: 'wrap',
					gap: 24,
					justifyContent: 'center',
					alignItems: 'flex-start',
				}}
			>
				<section style={cardStyle}>
					<Typography variant="h4">Controlled</Typography>
					<Typography
						variant="body"
						style={{ color: 'gray', margin: '4px 0 12px' }}
					>
						Anlık validasyon. Her tuş vuruşunda state güncellenir ve form
						yeniden render edilir.
					</Typography>
					<ControlledLoginForm />
				</section>

				<section style={cardStyle}>
					<Typography variant="h4">Uncontrolled</Typography>
					<Typography
						variant="body"
						style={{ color: 'gray', margin: '4px 0 12px' }}
					>
						Submit anında validasyon. Yazarken render alınmaz, değerler ref ile
						submit sırasında okunur.
					</Typography>
					<UncontrolledLoginForm />
				</section>
			</div>
		</>
	);
}

export default LoginFormDemo;
