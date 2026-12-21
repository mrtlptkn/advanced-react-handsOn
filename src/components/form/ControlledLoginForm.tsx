import { useState } from 'react';
import useRenderCount from '../../hooks/useRenderCount';
import RenderBadge from './RenderBadge';
import { formStyles } from './formStyles';
import { validateLogin, type LoginValues } from './loginValidation';

const initialValues: LoginValues = { email: '', password: '' };

// CONTROLLED: input değerlerinin sahibi React state'idir.
// Her tuş vuruşunda onChange -> setValues -> component yeniden render edilir.
// Bu sayede validasyonu her render'da anlık olarak hesaplayabiliriz.
function ControlledLoginForm() {
	const renderCount = useRenderCount(); // her renderda hooklar yeniden tetiklendiği için render sayısı hook içerisinde atar. 

	const [values, setValues] = useState<LoginValues>(initialValues);
	// Kullanıcı alana hiç dokunmadan "zorunludur" hatası görmesin diye blur olan alanları tutuyoruz.
	const [touched, setTouched] = useState({ email: false, password: false });
	const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

	// Hata bilgisi ayrı bir state değil, values'dan türetilen bir değerdir (derived state).
	// Her render'da (yani her tuşta) yeniden hesaplanır.
	const errors = validateLogin(values);
	const isValid = Object.keys(errors).length === 0;

	console.log('errors', errors);

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const { name, value } = e.target;

		console.log('name', 'value', name, value);

		setValues((prev) => ({ ...prev, [name]: value }));
		setSubmittedEmail(null);
	};

	const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
		const { name } = e.target;
		setTouched((prev) => ({ ...prev, [name]: true }));
	};

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		// Buton zaten disabled ama Enter tuşuyla submit edilebilir, o yüzden tekrar kontrol ediyoruz.
		if (!isValid) {
			setTouched({ email: true, password: true });
			return;
		}
		setSubmittedEmail(values.email);
	};

	// Controlled yaklaşımda reset: state'i başlangıç değerine çekmek yeterli.
	const handleReset = () => {
		setValues(initialValues);
		setTouched({ email: false, password: false });
		setSubmittedEmail(null);
	};

	const emailError = touched.email || values.email ? errors.email : undefined;
	const passwordError =
		touched.password || values.password ? errors.password : undefined;

	return (
		<div>
			<RenderBadge count={renderCount} />

			<p>
				{values.email} - {values.password}
			</p>

			<form onSubmit={handleSubmit} noValidate style={formStyles.form}>
				<div style={formStyles.field}>
					<label htmlFor="controlled-email" style={formStyles.label}>
						Email
					</label>
					<input
						id="controlled-email"
						name="email"
						type="email"
						autoComplete="off"
						placeholder="ornek@mail.com"
						value={values.email}
						onChange={handleChange}
						onBlur={handleBlur}
						style={formStyles.input(!!emailError)}
					/>
					<div style={formStyles.error}>{emailError}</div>
				</div>

				<div style={formStyles.field}>
					<label htmlFor="controlled-password" style={formStyles.label}>
						Şifre
					</label>
					<input
						id="controlled-password"
						name="password"
						type="password"
						autoComplete="off"
						placeholder="En az 6 karakter"
						value={values.password}
						onChange={handleChange}
						onBlur={handleBlur}
						style={formStyles.input(!!passwordError)}
					/>
					<div style={formStyles.error}>{passwordError}</div>
				</div>

				<div style={formStyles.actions}>
					<button type="submit" disabled={!isValid}>
						Giriş Yap
					</button>
					<button type="button" onClick={handleReset}>
						Sıfırla
					</button>
				</div>

				{submittedEmail && (
					<div style={formStyles.success}>
						Giriş başarılı: <strong>{submittedEmail}</strong>
					</div>
				)}
			</form>
		</div>
	);
}

export default ControlledLoginForm;
