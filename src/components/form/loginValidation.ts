// Controlled ve Uncontrolled login formlarının ortak kullandığı validasyon kuralları.
// İki form arasındaki tek fark validasyonun NE ZAMAN çalıştığıdır, kuralların kendisi aynıdır.

export type LoginValues = {
	email: string;
	password: string;
};

export type LoginErrors = Partial<Record<keyof LoginValues, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const MIN_PASSWORD_LENGTH = 6;

export function validateEmail(email: string): string | undefined {
	if (!email.trim()) return 'Email zorunludur.';
	if (!EMAIL_REGEX.test(email)) return 'Geçerli bir email giriniz.';
	return undefined;
}

export function validatePassword(password: string): string | undefined {
	if (!password) return 'Şifre zorunludur.';
	if (password.length < MIN_PASSWORD_LENGTH)
		return `Şifre en az ${MIN_PASSWORD_LENGTH} karakter olmalıdır.`;
	return undefined;
}

export function validateLogin(values: LoginValues): LoginErrors {
	const errors: LoginErrors = {};

	const emailError = validateEmail(values.email);
	if (emailError) errors.email = emailError;

	const passwordError = validatePassword(values.password);
	if (passwordError) errors.password = passwordError;

	return errors;
}
