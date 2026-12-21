# React: Controlled vs Uncontrolled Components

## 1. Controlled Component Nedir?

Controlled Component, form elemanının değerinin React state tarafından yönetildiği yaklaşımdır.

Yani input içerisindeki değer React'in kontrolündedir.

```jsx
import { useState } from 'react';

function LoginForm() {
	const [email, setEmail] = useState('');

	return (
		<form>
			<input
				type="email"
				value={email}
				onChange={(e) => setEmail(e.target.value)}
			/>

			<p>Email: {email}</p>
		</form>
	);
}
```

### Çalışma Mantığı

1. Kullanıcı input'a bir karakter girer.
2. `onChange` tetiklenir.
3. `setEmail` ile state güncellenir.
4. React component'i yeniden render eder.
5. Input'un değeri güncellenen state üzerinden belirlenir.

### Controlled Component Avantajları

- Input değerini her an kontrol edebiliriz.
- Anlık validation yapabiliriz.
- Input'a göre dinamik UI oluşturabiliriz.
- Bir input'un değerini başka input'lara yansıtabiliriz.
- Form verisini React state üzerinden yönetebiliriz.
- Input değerlerini kolayca değiştirebilir veya sıfırlayabiliriz.

Örnek: Şifre ve şifre tekrar kontrolü.

```jsx
const [password, setPassword] = useState('');
const [confirmPassword, setConfirmPassword] = useState('');

const isValid = password === confirmPassword;
```

---

## 2. Uncontrolled Component Nedir?

Uncontrolled Component yaklaşımında input değerini React state değil, doğrudan DOM yönetir.

React her karakter değişikliğinde state güncellemek zorunda değildir.

Input değerine ihtiyaç duyduğumuzda `useRef` ile DOM üzerinden erişebiliriz.

```jsx
import { useRef } from 'react';

function LoginForm() {
	const emailRef = useRef(null);

	const handleSubmit = (e) => {
		e.preventDefault();

		console.log(emailRef.current.value);
	};

	return (
		<form onSubmit={handleSubmit}>
			<input type="email" ref={emailRef} placeholder="Email" />

			<button type="submit">Submit</button>
		</form>
	);
}
```

### Çalışma Mantığı

1. Kullanıcı input'a değer girer.
2. Browser input değerini DOM üzerinde tutar.
3. React state güncellenmez.
4. Component yeniden render edilmez.
5. Form submit edildiğinde `ref.current.value` üzerinden input değerini alırız.

### Uncontrolled Component Avantajları

- Her input değişiminde React state güncellenmez.
- Input değişimleri nedeniyle component render edilmez.
- Basit formlarda daha az kod yazılabilir.
- Form değerleri gerektiğinde DOM üzerinden okunabilir.
- Çok sayıda input bulunan formlarda state yönetimi ihtiyacını azaltabilir.

---

## 3. Controlled vs Uncontrolled Karşılaştırması

| Özellik                     | Controlled                   | Uncontrolled     |
| --------------------------- | ---------------------------- | ---------------- |
| Değeri kim yönetir?         | React                        | DOM              |
| Veri nerede saklanır?       | React state                  | DOM              |
| useState gerekir mi?        | Genellikle evet              | Hayır            |
| useRef gerekir mi?          | Şart değil                   | Sıklıkla         |
| Her karakterde state update | Evet                         | Hayır            |
| Her karakterde React render | State güncellemesi nedeniyle | Hayır            |
| Anlık validation            | Kolay                        | Ek işlem gerekir |
| Dinamik UI                  | Kolay                        | Daha zor         |
| Form reset                  | State ile                    | DOM ile          |

---

## 4. Neden Uncontrolled Component Tercih Edebiliriz?

Burada asıl konumuz performans.

Örneğin 50 input alanından oluşan bir form düşünelim.

### Controlled Form Örneği

```jsx
import { useState } from 'react';

function LargeForm() {
	const [formData, setFormData] = useState({
		name: '',
		email: '',
		phone: '',
		address: '',
	});

	const handleChange = (e) => {
		setFormData((prev) => ({
			...prev,
			[e.target.name]: e.target.value,
		}));
	};

	return (
		<form>
			<input name="name" value={formData.name} onChange={handleChange} />

			<input name="email" value={formData.email} onChange={handleChange} />

			<input name="phone" value={formData.phone} onChange={handleChange} />

			<input name="address" value={formData.address} onChange={handleChange} />
		</form>
	);
}
```

Her değişiklikte `formData` state'i güncellenir ve `LargeForm` yeniden render edilir.

### Uncontrolled Form Örneği

```jsx
import { useRef } from 'react';

function LargeForm() {
	const formRef = useRef(null);

	const handleSubmit = (e) => {
		e.preventDefault();

		const formData = new FormData(formRef.current);

		console.log(Object.fromEntries(formData));
	};

	return (
		<form ref={formRef} onSubmit={handleSubmit}>
			<input name="name" />
			<input name="email" />
			<input name="phone" />
			<input name="address" />

			<button type="submit">Submit</button>
		</form>
	);
}
```

Burada input değerlerini tek tek state içerisinde saklamıyoruz.

Form submit edildiğinde bütün değerleri `FormData` ile alıyoruz.

### Performans Avantajı

- Kullanıcı input'a her karakter girdiğinde React state güncellemesi gerçekleşmez.
- Input değişimleri nedeniyle component yeniden render edilmez.
- Daha az state yönetimi gerekir.
- Büyük formlarda gereksiz render maliyetleri azaltılabilir.

**Önemli:** Controlled component kullanmak bütün uygulamanın render edilmesi anlamına gelmez. React yalnızca güncellenen component'i ve gerekli alt ağaçları işler.

Controlled yaklaşımda da component'leri parçalayarak ve render maliyetini azaltarak iyi performans elde edilebilir.

---

## 5. Uncontrolled Component Hangi Durumlarda Daha Mantıklı?

### 5.1. Basit Login Formları

Email ve password alanları kullanıcı tarafından doldurulur, submit edildiğinde değerler alınır.

Anlık UI güncellemesi gerekmiyorsa uncontrolled yaklaşım yeterli olabilir.

### 5.2. Büyük Formlar

Çok sayıda input içeren ve değerlerin yalnızca submit sırasında gerekli olduğu formlarda kullanılabilir.

Örnekler:

- Kullanıcı kayıt formları.
- Anket formları.
- Başvuru formları.
- Veri giriş ekranları.

### 5.3. File Input

File input, uncontrolled kullanımın özellikle doğal olduğu alanlardan biridir.

```jsx
import { useRef } from 'react';

function FileUpload() {
	const fileRef = useRef(null);

	const handleUpload = () => {
		const file = fileRef.current.files[0];

		console.log(file);
	};

	return (
		<>
			<input type="file" ref={fileRef} />

			<button onClick={handleUpload}>Upload</button>
		</>
	);
}
```

Dosya seçimini browser yönetir. Dosyayı `ref.current.files` üzerinden okuyabiliriz.

### 5.4. Üçüncü Parti Form Kütüphaneleri

React Hook Form, varsayılan yaklaşımında uncontrolled input'ları ve ref'leri yoğun şekilde kullanır.

Bunun amaçları:

- Input değerlerini her karakterde React state'e taşımamak.
- Gereksiz render'ları azaltmak.
- Form alanlarını bağımsız şekilde yönetmek.
- Validation ve form state yönetimini optimize etmek.

Not: React Hook Form'un tüm özellikleri uncontrolled değildir. Controller gibi API'lerle controlled component'ler de yönetilebilir.

---

## 6. Controlled Component Ne Zaman Tercih Edilmeli?

Uncontrolled yaklaşım her zaman daha iyi değildir.

Şu durumlarda controlled yaklaşım daha mantıklıdır:

- Kullanıcı yazarken anlık validation yapılacaksa.
- Input değerine göre başka alanlar değişecekse.
- Character counter gösterilecekse.
- Dinamik autocomplete yapılacaksa.
- Form alanları birbirine bağımlıysa.
- Kullanıcının girdiği değer anlık olarak başka bir yerde gösterilecekse.

### Örnek: Anlık Validation

```jsx
import { useState } from 'react';

function UsernameInput() {
	const [username, setUsername] = useState('');

	const isValid = username.length >= 3;

	return (
		<>
			<input value={username} onChange={(e) => setUsername(e.target.value)} />

			{!isValid && <p>Username en az 3 karakter olmalı.</p>}
		</>
	);
}
```

Burada controlled yaklaşım daha doğaldır.

---

## 7. React Hook Form Neden useRef Kullanır?

Gerçek projelerde bu konuyu anlamak için güzel bir örnek React Hook Form'dur.

Örneğin:

```jsx
import { useForm } from 'react-hook-form';

function LoginForm() {
	const { register, handleSubmit } = useForm();

	const onSubmit = (data) => {
		console.log(data);
	};

	return (
		<form onSubmit={handleSubmit(onSubmit)}>
			<input {...register('email')} />

			<input {...register('password')} />

			<button type="submit">Login</button>
		</form>
	);
}
```

Burada `register()` input elementlerini form kütüphanesine bağlar.

React Hook Form, ref ve DOM tabanlı yaklaşımı kullanarak input değerlerini yönetebilir.

Böylece her karakter değişiminde bütün formun React state üzerinden güncellenmesine gerek kalmaz.

Özellikle büyük formlarda bu yaklaşım performans açısından avantaj sağlayabilir.

Dokümantasyon:

https://react-hook-form.com/

---

## 8. Hangi Yaklaşımı Seçmeliyiz?

| Senaryo                            | Tercih                           |
| ---------------------------------- | -------------------------------- |
| Basit login formu                  | Uncontrolled olabilir            |
| Anlık validation                   | Controlled                       |
| Dinamik autocomplete               | Controlled                       |
| Çok sayıda bağımsız input          | Uncontrolled değerlendirilebilir |
| File upload                        | Uncontrolled                     |
| Character counter                  | Controlled                       |
| Form submit sırasında veri toplama | Uncontrolled                     |
| Birbirine bağlı form alanları      | Controlled                       |
| React Hook Form                    | Genellikle uncontrolled yaklaşım |

### Karar Verme Mantığı

**UI'ın her değişiklikte güncellenmesi gerekiyor mu?**

- Evet: Controlled Component
- Hayır: Uncontrolled Component değerlendirilebilir.

**Form değerlerine yalnızca submit sırasında mı ihtiyacımız var?**

- Evet: Uncontrolled yaklaşım uygun olabilir.
- Hayır: Controlled yaklaşım daha kullanışlı olabilir.

---

## 9. Sonuç

Uncontrolled component'i yalnızca performans için tercih etmemeliyiz. Öncelikle formun nasıl çalışması gerektiğini düşünmeliyiz.

- UI'ın her değişiklikte güncellenmesi gerekiyorsa Controlled.
- Değerler yalnızca gerektiğinde okunacaksa Uncontrolled.
- Büyük ve karmaşık formlarda React Hook Form gibi bir kütüphaneyi değerlendirebiliriz.

### En Önemli Çıkarım

**Controlled Component'te React form verisinin sahibidir.**

**Uncontrolled Component'te ise DOM form verisinin sahibidir.**

Bu fark hem veri akışını hem de render davranışını belirler.

---

## 10. Resmi Kaynaklar

- [React - Sharing State Between Components](https://react.dev/learn/sharing-state-between-components)
- [React - Referencing Values with Refs](https://react.dev/learn/referencing-values-with-refs)
- [React - React DOM Input](https://react.dev/reference/react-dom/components/input)
- [React Hook Form Documentation](https://react-hook-form.com/)
