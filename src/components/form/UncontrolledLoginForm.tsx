import { useRef, useState } from 'react';
import useRenderCount from '../../hooks/useRenderCount';
import RenderBadge from './RenderBadge';
import { formStyles } from './formStyles';
import { validateLogin, type LoginErrors } from './loginValidation';

// UNCONTROLLED: input değerlerinin sahibi DOM'dur.
// Kullanıcı yazarken React'in haberi olmaz: state güncellenmez, render alınmaz.
// Değerleri sadece ihtiyaç duyduğumuzda (submit anında) ref üzerinden okuruz.
function UncontrolledLoginForm() {
	const renderCount = useRenderCount();

	const emailRef = useRef<HTMLInputElement>(null);
	const passwordRef = useRef<HTMLInputElement>(null);

	// Input değerleri için state YOK. State sadece ekranda göstereceğimiz sonuçlar için var
	// (hatalar ve başarı mesajı). Bunlar da sadece submit anında değişir.
	const [errors, setErrors] = useState<LoginErrors>({});
	const [submittedEmail, setSubmittedEmail] = useState<string | null>(null);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		// Validasyon ilk kez burada, submit anında çalışır.
		const values = {
			email: emailRef.current?.value ?? '',
			password: passwordRef.current?.value ?? '',
		};
		const validationErrors = validateLogin(values);

		setErrors(validationErrors);

		if (Object.keys(validationErrors).length > 0) {
			setSubmittedEmail(null);
			// Hatalı ilk alana odaklanıyoruz. Bu da ref'in bir avantajı.
			if (validationErrors.email) emailRef.current?.focus();
			else passwordRef.current?.focus();
			return;
		}

		setSubmittedEmail(values.email);
	};

	// Uncontrolled yaklaşımda reset: DOM'a form.reset() dedirtiriz.
	const handleReset = (e: React.MouseEvent<HTMLButtonElement>) => {
		e.currentTarget.form?.reset();
		setErrors({});
		setSubmittedEmail(null);
	};

	return (
		<div>
			<RenderBadge count={renderCount} />

			<form onSubmit={handleSubmit} noValidate style={formStyles.form}>
				<div style={formStyles.field}>
					<label htmlFor="uncontrolled-email" style={formStyles.label}>
						Email
					</label>
					{/* value/onChange yok: input'u DOM yönetiyor */}
					<input
						id="uncontrolled-email"
						name="email"
						type="email"
						autoComplete="off"
						placeholder="ornek@mail.com"
						ref={emailRef}
						style={formStyles.input(!!errors.email)}
					/>
					<div style={formStyles.error}>{errors.email}</div>
				</div>

				<div style={formStyles.field}>
					<label htmlFor="uncontrolled-password" style={formStyles.label}>
						Şifre
					</label>
					<input
						id="uncontrolled-password"
						name="password"
						type="password"
						autoComplete="off"
						placeholder="En az 6 karakter"
						ref={passwordRef}
						style={formStyles.input(!!errors.password)}
					/>
					<div style={formStyles.error}>{errors.password}</div>
				</div>

				<div style={formStyles.actions}>
					<button type="submit">Giriş Yap</button>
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

export default UncontrolledLoginForm;
