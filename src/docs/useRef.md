# React useRef Kullanımı: Kapsamlı Rehber

## 1. useRef Nedir?

React'te `useRef`, render'lar arasında değer saklamamızı sağlayan, fakat değeri değiştiğinde component'in yeniden render edilmesine neden olmayan bir Hook'tur.

Temel mantık:

- `useState`: UI'ı yönetmek için kullanılır.
- `useRef`: Render tetiklemeden değer saklamak için kullanılır.

```jsx
import { useRef } from 'react';

const myRef = useRef(initialValue);

myRef.current = newValue;
```

`current` property'si üzerinden değere erişir ve değerini güncelleriz.

### useState ve useRef farkı

| Özellik                         | useState | useRef |
| ------------------------------- | -------- | ------ |
| Değer saklar mı?                | Evet     | Evet   |
| Değişince render tetikler mi?   | Evet     | Hayır  |
| Render'lar arasında korunur mu? | Evet     | Evet   |
| UI yönetimi için uygun mu?      | Evet     | Hayır  |
| DOM erişimi için kullanılır mı? | Hayır    | Evet   |

---

## 2. useRef Kullanım Senaryoları

### 2.1. DOM Elementlerine Erişim

En yaygın kullanım alanlarından biridir.

Input'a focus vermek, scroll yapmak, video oynatmak gibi DOM üzerinde doğrudan işlem yapmamız gereken durumlarda kullanılır.

```jsx
import { useRef } from 'react';

function Search() {
	const inputRef = useRef(null);

	const handleFocus = () => {
		inputRef.current.focus();
	};

	return (
		<div>
			<input ref={inputRef} placeholder="Search..." />

			<button onClick={handleFocus}>Focus Input</button>
		</div>
	);
}
```

Kullanım alanları:

- Input'a otomatik focus verme.
- Modal açıldığında belirli bir elemente focus verme.
- Element yüksekliğini veya genişliğini ölçme.
- Scroll pozisyonunu kontrol etme.
- Video veya audio elementlerini kontrol etme.

### 2.2. setInterval ve setTimeout Yönetimi

Timer ve interval işlemlerinde oldukça faydalıdır.

```jsx
import { useEffect, useRef, useState } from 'react';

function Timer() {
	const [seconds, setSeconds] = useState(0);
	const intervalRef = useRef(null);

	const startTimer = () => {
		if (intervalRef.current) return;

		intervalRef.current = setInterval(() => {
			setSeconds((prev) => prev + 1);
		}, 1000);
	};

	const stopTimer = () => {
		clearInterval(intervalRef.current);
		intervalRef.current = null;
	};

	useEffect(() => {
		return () => {
			clearInterval(intervalRef.current);
		};
	}, []);

	return (
		<div>
			<p>{seconds}</p>

			<button onClick={startTimer}>Start</button>
			<button onClick={stopTimer}>Stop</button>
		</div>
	);
}
```

Neden useRef kullandık?

- Interval ID'sini saklamamız gerekiyor.
- Interval ID değiştiğinde component'in render edilmesine ihtiyacımız yok.
- Component unmount olduğunda interval'i temizleyebiliyoruz.

### 2.3. Önceki Değeri Saklamak (Previous Value)

Bazı durumlarda bir state'in önceki değerine ihtiyaç duyabiliriz.

```jsx
import { useEffect, useRef, useState } from 'react';

function Counter() {
	const [count, setCount] = useState(0);
	const previousCount = useRef(null);

	useEffect(() => {
		previousCount.current = count;
	}, [count]);

	return (
		<div>
			<p>Current: {count}</p>
			<p>Previous: {previousCount.current}</p>

			<button onClick={() => setCount((c) => c + 1)}>Increase</button>
		</div>
	);
}
```

Kullanım alanları:

- Önceki route'u takip etmek.
- Önceki filtre değerini saklamak.
- Değişiklik karşılaştırması yapmak.
- Animasyonlarda önceki ve yeni değerleri karşılaştırmak.

### 2.4. API İsteklerinde Önceki İsteği İptal Etmek

Autocomplete, canlı arama ve filtreleme işlemlerinde kullanışlıdır.

```jsx
import { useRef } from 'react';

function Search() {
	const controllerRef = useRef(null);

	const handleSearch = async (value) => {
		controllerRef.current?.abort();

		const controller = new AbortController();
		controllerRef.current = controller;

		try {
			const response = await fetch(`/api/search?q=${value}`, {
				signal: controller.signal,
			});

			const data = await response.json();

			console.log(data);
		} catch (error) {
			if (error.name !== 'AbortError') {
				console.error(error);
			}
		}
	};

	return (
		<input
			onChange={(e) => handleSearch(e.target.value)}
			placeholder="Search..."
		/>
	);
}
```

Avantajları:

- Önceki isteğin controller'ını saklamak.
- Yeni istek geldiğinde önceki isteği iptal etmek.
- Controller değiştiğinde component'i render etmemek.

### 2.5. Double Click ve Duplicate İşlem Engelleme

Örneğin kullanıcı ödeme butonuna hızlıca iki kez tıklıyor. Aynı işlemin iki kez çalışmasını engellemek istiyoruz.

```jsx
import { useRef, useState } from 'react';

function PaymentButton() {
	const [loading, setLoading] = useState(false);
	const requestInProgress = useRef(false);

	const handlePayment = async () => {
		if (requestInProgress.current) return;

		requestInProgress.current = true;
		setLoading(true);

		try {
			await fetch('/api/payment', {
				method: 'POST',
			});
		} finally {
			requestInProgress.current = false;
			setLoading(false);
		}
	};

	return (
		<button disabled={loading} onClick={handlePayment}>
			{loading ? 'Processing...' : 'Pay'}
		</button>
	);
}
```

Burada iki farklı sorumluluk vardır:

- `useRef`: Aynı işlemin tekrar başlamasını engelleyen senkron kontrol.
- `useState`: Kullanıcıya loading durumunu göstermek.

Önemli: Gerçek ödeme sistemlerinde frontend kontrolü yeterli değildir. Backend tarafında da idempotency kontrolü yapılmalıdır.

### 2.6. Stale Closure Problemini Önlemek

Bazı durumlarda uzun süre çalışan bir callback, oluşturulduğu render'daki eski state değerini kullanabilir.

Buna stale closure denir.

```jsx
import { useEffect, useRef, useState } from 'react';

function Component() {
	const [count, setCount] = useState(0);
	const countRef = useRef(count);

	useEffect(() => {
		countRef.current = count;
	}, [count]);

	useEffect(() => {
		const interval = setInterval(() => {
			console.log(countRef.current);
		}, 1000);

		return () => clearInterval(interval);
	}, []);

	return <button onClick={() => setCount((c) => c + 1)}>Increase</button>;
}
```

Avantajları:

- Interval yeniden oluşturulmadan güncel değere erişilebilir.
- Uzun süre çalışan callback'lerde eski değer problemi azaltılabilir.

Not: Her stale closure probleminde ref kullanmak zorunda değiliz. Fonksiyonel state güncellemeleri, effect bağımlılıkları veya uygun durumlarda useEffectEvent değerlendirilebilir.

---

## 3. useRef Performans Optimizasyonu Sağlar mı?

Önemli bir ayrım:

**useRef doğrudan kodu hızlandırmaz. Sadece ref değişikliklerinin React render mekanizmasını tetiklemesini engeller.**

Dolayısıyla doğru senaryoda kullanıldığında gereksiz render'ları azaltabilir.

### useState ile kullanım

```jsx
function App() {
	const [counter, setCounter] = useState(0);

	const handleClick = () => {
		setCounter(counter + 1);
	};

	return <button onClick={handleClick}>Click</button>;
}
```

Her tıklamada component yeniden render edilir.

### useRef ile kullanım

```jsx
function App() {
	const counterRef = useRef(0);

	const handleClick = () => {
		counterRef.current++;
		console.log(counterRef.current);
	};

	return <button onClick={handleClick}>Click</button>;
}
```

Burada component yeniden render edilmez.

Ancak ikinci örnekte counter değerini ekranda göstermiyoruz. Çünkü ref değiştiğinde React UI'ı güncellemez.

### Performans açısından avantajlı olduğu durumlar

| Senaryo                          | useRef avantajı                                 |
| -------------------------------- | ----------------------------------------------- |
| Timer ID saklama                 | Gereksiz render oluşmaz                         |
| Mouse koordinatlarını takip etme | Her koordinat değişiminde render gerekmez       |
| Scroll pozisyonu saklama         | UI güncellenmesi gerekmiyorsa render engellenir |
| Animation frame ID               | Frame ID değişimleri render oluşturmaz          |
| WebSocket instance saklama       | Bağlantı nesnesi değişimleri render oluşturmaz  |
| Request controller saklama       | Controller değişimi render oluşturmaz           |
| Geçici işlem flag'leri           | UI değişmeden senkron kontrol yapılabilir       |

### Mouse Tracking Örneği

Mouse hareketi saniyede onlarca kez tetiklenebilir.

Her hareket için state güncellemek gereksiz render'lara neden olabilir.

```jsx
function MouseTracker() {
	const mousePosition = useRef({
		x: 0,
		y: 0,
	});

	const handleMouseMove = (event) => {
		mousePosition.current = {
			x: event.clientX,
			y: event.clientY,
		};
	};

	return <div onMouseMove={handleMouseMove}>Mouse hareket ettir</div>;
}
```

Burada mouse hareketlerinde component tekrar tekrar render edilmez.

Eğer koordinatları ekranda göstermek isteseydik useState kullanmamız gerekirdi.

---

## 4. useRef Kullanırken Dikkat Edilmesi Gerekenler

### 4.1. UI'da Gösterilecek Değerleri useRef ile Saklamayın

Yanlış kullanım:

```jsx
function Counter() {
	const countRef = useRef(0);

	return (
		<>
			<p>{countRef.current}</p>

			<button onClick={() => countRef.current++}>Increase</button>
		</>
	);
}
```

Butona tıkladığımızda değer değişir ama ekrandaki sayı güncellenmez.

Çünkü React, ref.current değişikliğinden haberdar olmaz.

Doğru kullanım:

```jsx
function Counter() {
	const [count, setCount] = useState(0);

	return (
		<>
			<p>{count}</p>

			<button onClick={() => setCount((c) => c + 1)}>Increase</button>
		</>
	);
}
```

**Kural:** Değer değiştiğinde UI'ın güncellenmesi gerekiyorsa useState kullan.

### 4.2. Render Sırasında ref.current Değiştirmeyin

Riskli kullanım:

```jsx
function Component() {
	const countRef = useRef(0);

	countRef.current++;

	return <div>Hello</div>;
}
```

React component'lerin mümkün olduğunca pure olmasını bekler.

Render sırasında ref değiştirmek, özellikle Strict Mode ve concurrent rendering senaryolarında tahmin edilmesi zor davranışlara neden olabilir.

Ref değişikliklerini genellikle:

- Event handler içerisinde.
- useEffect içerisinde.
- Callback fonksiyonlarında.

yapmalıyız.

İstisna: İlk oluşturma sırasında deterministik bir initialization yapılabilir.

### 4.3. Her Şeyi useRef'e Taşımayın

Gereksiz render oluşmasın diye state yerine ref kullanmak yanlış bir optimizasyon yaklaşımıdır.

Örneğin:

```jsx
const formDataRef = useRef({
	name: '',
	email: '',
	password: '',
});
```

Eğer bu değerler değiştikçe formun UI'ının güncellenmesi gerekiyorsa state kullanmak daha doğrudur.

### 4.4. useRef ile Performans Sorunlarını Gizlemeyin

Büyük bir component sürekli render ediliyorsa bütün state değerlerini ref'e taşımak sorunu çözmez.

Öncelikle şunları değerlendirmek gerekir:

- Gereksiz state güncellemeleri var mı?
- Component gereksiz yere render ediliyor mu?
- React.memo gerekli mi?
- useMemo veya useCallback gerçekten fayda sağlar mı?
- Component'leri daha küçük parçalara ayırabilir miyiz?

useRef, React.memo veya useMemo yerine geçen bir optimizasyon aracı değildir.

---

## 5. useRef, useState, useMemo ve useCallback Farkları

| Hook        | Temel amacı                       |
| ----------- | --------------------------------- |
| useState    | UI state yönetimi                 |
| useRef      | Render tetiklemeden değer saklama |
| useMemo     | Hesaplanan değeri cache'leme      |
| useCallback | Fonksiyon referansını cache'leme  |

Örnekler:

- Kullanıcının seçtiği tema: useState
- Aktif input elementini saklamak: useRef
- Büyük bir listenin filtrelenmiş sonucunu cache'lemek: useMemo
- Memoized child component'e stabil callback göndermek: useCallback

---

## 6. Hangi Durumda Hangi Hook Kullanılmalı?

Bir değer saklaman gerekiyor.

**Soru 1:** Bu değer değiştiğinde ekrandaki UI güncellenmeli mi?

- Evet: useState
- Hayır: useRef

**Soru 2:** Amaç hesaplama veya fonksiyon referansını optimize etmek mi?

- Hesaplanan değeri cache'lemek: useMemo
- Fonksiyon referansını cache'lemek: useCallback

### Karar Tablosu

| İhtiyaç                              | Tercih      |
| ------------------------------------ | ----------- |
| Kullanıcı input değerini göstermek   | useState    |
| DOM elementine erişmek               | useRef      |
| Timer ID saklamak                    | useRef      |
| Önceki değeri saklamak               | useRef      |
| Hesaplanmış listeyi cache'lemek      | useMemo     |
| Callback referansını korumak         | useCallback |
| Loading durumunu göstermek           | useState    |
| WebSocket instance saklamak          | useRef      |
| UI'da gösterilen mouse koordinatları | useState    |

---

## 7. İleri Seviye useRef Kullanım Alanları

Gerçek projelerde karşılaşabileceğimiz diğer kullanım alanları:

### WebSocket

WebSocket instance'ını ref içerisinde tutarak bağlantıyı component render'larından bağımsız yönetebiliriz.

### requestAnimationFrame

Animation frame ID'sini saklayıp gerektiğinde iptal edebiliriz.

### Canvas

Canvas DOM elementine erişerek React dışında çizim işlemleri yapabiliriz.

### Third-party Libraries

Chart.js, Mapbox gibi imperative API kullanan kütüphanelerin instance'larını saklayabiliriz.

### Uncontrolled Components

Form input değerlerini doğrudan DOM üzerinden okuyabiliriz.

Bunlar React ile browser API'leri veya React dışındaki sistemler arasında köprü kurduğumuz senaryolardır.

### Lazy Initialization

Önemli detay:

```jsx
const ref = useRef(new ExpensiveObject());
```

Bu kullanımda `ExpensiveObject` constructor'ı her render'da çalışır. Sadece ilk değer saklanıyor olsa bile constructor tekrar çağrılır.

Pahalı bir initialization varsa şu yaklaşım tercih edilebilir:

```jsx
const instanceRef = useRef(null);

if (instanceRef.current === null) {
	instanceRef.current = new ExpensiveObject();
}
```

Bu initialization deterministik olmalıdır.

---

## 8. Özet

| Soru                                       | Cevap              |
| ------------------------------------------ | ------------------ |
| Ref değişince render olur mu?              | Hayır              |
| Ref değeri render'lar arasında korunur mu? | Evet               |
| Her türlü veriyi saklayabilir mi?          | Evet               |
| UI state yerine kullanılmalı mı?           | Hayır              |
| DOM manipülasyonu için uygun mu?           | Evet               |
| Performans optimizasyonu sağlar mı?        | Uygun durumda evet |
| useMemo yerine geçer mi?                   | Hayır              |
| useCallback yerine geçer mi?               | Hayır              |

### En Önemli Çıkarım

useRef'i bir performans Hook'u olarak değil, React'in reaktif sisteminin dışında saklanması gereken değerler için bir araç olarak düşünmeliyiz.

Performans avantajı da bu yaklaşımın doğal sonucudur.

### Resmi React Kaynakları

- [React - useRef API Reference](https://react.dev/reference/react/useRef)
- [React - Referencing Values with Refs](https://react.dev/learn/referencing-values-with-refs)
- [React - Manipulating the DOM with Refs](https://react.dev/learn/manipulating-the-dom-with-refs)

### Önerilen Sonraki Konu

useRef + useEffect + useCallback kombinasyonunu öğrenmek.

Bu üçlüyü birlikte anlamak aşağıdaki problemleri çözmeyi kolaylaştırır:

- Stale closure
- Interval yönetimi
- API istekleri
- Event listener yönetimi
- DOM ve browser API etkileşimleri

# React useRef Kullanımı: Kapsamlı Rehber

## 1. useRef Nedir?

React'te `useRef`, render'lar arasında değer saklamamızı sağlayan, fakat değeri değiştiğinde component'in yeniden render edilmesine neden olmayan bir Hook'tur.

Temel mantık:

- `useState`: UI'ı yönetmek için kullanılır.
- `useRef`: Render tetiklemeden değer saklamak için kullanılır.

```jsx
import { useRef } from 'react';

const myRef = useRef(initialValue);

myRef.current = newValue;
```

`current` property'si üzerinden değere erişir ve değerini güncelleriz.

### useState ve useRef farkı

| Özellik                         | useState | useRef |
| ------------------------------- | -------- | ------ |
| Değer saklar mı?                | Evet     | Evet   |
| Değişince render tetikler mi?   | Evet     | Hayır  |
| Render'lar arasında korunur mu? | Evet     | Evet   |
| UI yönetimi için uygun mu?      | Evet     | Hayır  |
| DOM erişimi için kullanılır mı? | Hayır    | Evet   |

---

## 2. useRef Kullanım Senaryoları

### 2.1. DOM Elementlerine Erişim

En yaygın kullanım alanlarından biridir.

Input'a focus vermek, scroll yapmak, video oynatmak gibi DOM üzerinde doğrudan işlem yapmamız gereken durumlarda kullanılır.

```jsx
import { useRef } from 'react';

function Search() {
	const inputRef = useRef(null);

	const handleFocus = () => {
		inputRef.current.focus();
	};

	return (
		<div>
			<input ref={inputRef} placeholder="Search..." />

			<button onClick={handleFocus}>Focus Input</button>
		</div>
	);
}
```

Kullanım alanları:

- Input'a otomatik focus verme.
- Modal açıldığında belirli bir elemente focus verme.
- Element yüksekliğini veya genişliğini ölçme.
- Scroll pozisyonunu kontrol etme.
- Video veya audio elementlerini kontrol etme.

### 2.2. setInterval ve setTimeout Yönetimi

Timer ve interval işlemlerinde oldukça faydalıdır.

```jsx
import { useEffect, useRef, useState } from 'react';

function Timer() {
	const [seconds, setSeconds] = useState(0);
	const intervalRef = useRef(null);

	const startTimer = () => {
		if (intervalRef.current) return;

		intervalRef.current = setInterval(() => {
			setSeconds((prev) => prev + 1);
		}, 1000);
	};

	const stopTimer = () => {
		clearInterval(intervalRef.current);
		intervalRef.current = null;
	};

	useEffect(() => {
		return () => {
			clearInterval(intervalRef.current);
		};
	}, []);

	return (
		<div>
			<p>{seconds}</p>

			<button onClick={startTimer}>Start</button>
			<button onClick={stopTimer}>Stop</button>
		</div>
	);
}
```

Neden useRef kullandık?

- Interval ID'sini saklamamız gerekiyor.
- Interval ID değiştiğinde component'in render edilmesine ihtiyacımız yok.
- Component unmount olduğunda interval'i temizleyebiliyoruz.

### 2.3. Önceki Değeri Saklamak (Previous Value)

Bazı durumlarda bir state'in önceki değerine ihtiyaç duyabiliriz.

```jsx
import { useEffect, useRef, useState } from 'react';

function Counter() {
	const [count, setCount] = useState(0);
	const previousCount = useRef(null);

	useEffect(() => {
		previousCount.current = count;
	}, [count]);

	return (
		<div>
			<p>Current: {count}</p>
			<p>Previous: {previousCount.current}</p>

			<button onClick={() => setCount((c) => c + 1)}>Increase</button>
		</div>
	);
}
```

Kullanım alanları:

- Önceki route'u takip etmek.
- Önceki filtre değerini saklamak.
- Değişiklik karşılaştırması yapmak.
- Animasyonlarda önceki ve yeni değerleri karşılaştırmak.

### 2.4. API İsteklerinde Önceki İsteği İptal Etmek

Autocomplete, canlı arama ve filtreleme işlemlerinde kullanışlıdır.

```jsx
import { useRef } from 'react';

function Search() {
	const controllerRef = useRef(null);

	const handleSearch = async (value) => {
		controllerRef.current?.abort();

		const controller = new AbortController();
		controllerRef.current = controller;

		try {
			const response = await fetch(`/api/search?q=${value}`, {
				signal: controller.signal,
			});

			const data = await response.json();

			console.log(data);
		} catch (error) {
			if (error.name !== 'AbortError') {
				console.error(error);
			}
		}
	};

	return (
		<input
			onChange={(e) => handleSearch(e.target.value)}
			placeholder="Search..."
		/>
	);
}
```

Avantajları:

- Önceki isteğin controller'ını saklamak.
- Yeni istek geldiğinde önceki isteği iptal etmek.
- Controller değiştiğinde component'i render etmemek.

### 2.5. Double Click ve Duplicate İşlem Engelleme

Örneğin kullanıcı ödeme butonuna hızlıca iki kez tıklıyor. Aynı işlemin iki kez çalışmasını engellemek istiyoruz.

```jsx
import { useRef, useState } from 'react';

function PaymentButton() {
	const [loading, setLoading] = useState(false);
	const requestInProgress = useRef(false);

	const handlePayment = async () => {
		if (requestInProgress.current) return;

		requestInProgress.current = true;
		setLoading(true);

		try {
			await fetch('/api/payment', {
				method: 'POST',
			});
		} finally {
			requestInProgress.current = false;
			setLoading(false);
		}
	};

	return (
		<button disabled={loading} onClick={handlePayment}>
			{loading ? 'Processing...' : 'Pay'}
		</button>
	);
}
```

Burada iki farklı sorumluluk vardır:

- `useRef`: Aynı işlemin tekrar başlamasını engelleyen senkron kontrol.
- `useState`: Kullanıcıya loading durumunu göstermek.

Önemli: Gerçek ödeme sistemlerinde frontend kontrolü yeterli değildir. Backend tarafında da idempotency kontrolü yapılmalıdır.

### 2.6. Stale Closure Problemini Önlemek

Bazı durumlarda uzun süre çalışan bir callback, oluşturulduğu render'daki eski state değerini kullanabilir.

Buna stale closure denir.

```jsx
import { useEffect, useRef, useState } from 'react';

function Component() {
	const [count, setCount] = useState(0);
	const countRef = useRef(count);

	useEffect(() => {
		countRef.current = count;
	}, [count]);

	useEffect(() => {
		const interval = setInterval(() => {
			console.log(countRef.current);
		}, 1000);

		return () => clearInterval(interval);
	}, []);

	return <button onClick={() => setCount((c) => c + 1)}>Increase</button>;
}
```

Avantajları:

- Interval yeniden oluşturulmadan güncel değere erişilebilir.
- Uzun süre çalışan callback'lerde eski değer problemi azaltılabilir.

Not: Her stale closure probleminde ref kullanmak zorunda değiliz. Fonksiyonel state güncellemeleri, effect bağımlılıkları veya uygun durumlarda useEffectEvent değerlendirilebilir.

---

## 3. useRef Performans Optimizasyonu Sağlar mı?

Önemli bir ayrım:

**useRef doğrudan kodu hızlandırmaz. Sadece ref değişikliklerinin React render mekanizmasını tetiklemesini engeller.**

Dolayısıyla doğru senaryoda kullanıldığında gereksiz render'ları azaltabilir.

### useState ile kullanım

```jsx
function App() {
	const [counter, setCounter] = useState(0);

	const handleClick = () => {
		setCounter(counter + 1);
	};

	return <button onClick={handleClick}>Click</button>;
}
```

Her tıklamada component yeniden render edilir.

### useRef ile kullanım

```jsx
function App() {
	const counterRef = useRef(0);

	const handleClick = () => {
		counterRef.current++;
		console.log(counterRef.current);
	};

	return <button onClick={handleClick}>Click</button>;
}
```

Burada component yeniden render edilmez.

Ancak ikinci örnekte counter değerini ekranda göstermiyoruz. Çünkü ref değiştiğinde React UI'ı güncellemez.

### Performans açısından avantajlı olduğu durumlar

| Senaryo                          | useRef avantajı                                 |
| -------------------------------- | ----------------------------------------------- |
| Timer ID saklama                 | Gereksiz render oluşmaz                         |
| Mouse koordinatlarını takip etme | Her koordinat değişiminde render gerekmez       |
| Scroll pozisyonu saklama         | UI güncellenmesi gerekmiyorsa render engellenir |
| Animation frame ID               | Frame ID değişimleri render oluşturmaz          |
| WebSocket instance saklama       | Bağlantı nesnesi değişimleri render oluşturmaz  |
| Request controller saklama       | Controller değişimi render oluşturmaz           |
| Geçici işlem flag'leri           | UI değişmeden senkron kontrol yapılabilir       |

### Mouse Tracking Örneği

Mouse hareketi saniyede onlarca kez tetiklenebilir.

Her hareket için state güncellemek gereksiz render'lara neden olabilir.

```jsx
function MouseTracker() {
	const mousePosition = useRef({
		x: 0,
		y: 0,
	});

	const handleMouseMove = (event) => {
		mousePosition.current = {
			x: event.clientX,
			y: event.clientY,
		};
	};

	return <div onMouseMove={handleMouseMove}>Mouse hareket ettir</div>;
}
```

Burada mouse hareketlerinde component tekrar tekrar render edilmez.

Eğer koordinatları ekranda göstermek isteseydik useState kullanmamız gerekirdi.

---

## 4. useRef Kullanırken Dikkat Edilmesi Gerekenler

### 4.1. UI'da Gösterilecek Değerleri useRef ile Saklamayın

Yanlış kullanım:

```jsx
function Counter() {
	const countRef = useRef(0);

	return (
		<>
			<p>{countRef.current}</p>

			<button onClick={() => countRef.current++}>Increase</button>
		</>
	);
}
```

Butona tıkladığımızda değer değişir ama ekrandaki sayı güncellenmez.

Çünkü React, ref.current değişikliğinden haberdar olmaz.

Doğru kullanım:

```jsx
function Counter() {
	const [count, setCount] = useState(0);

	return (
		<>
			<p>{count}</p>

			<button onClick={() => setCount((c) => c + 1)}>Increase</button>
		</>
	);
}
```

**Kural:** Değer değiştiğinde UI'ın güncellenmesi gerekiyorsa useState kullan.

### 4.2. Render Sırasında ref.current Değiştirmeyin

Riskli kullanım:

```jsx
function Component() {
	const countRef = useRef(0);

	countRef.current++;

	return <div>Hello</div>;
}
```

React component'lerin mümkün olduğunca pure olmasını bekler.

Render sırasında ref değiştirmek, özellikle Strict Mode ve concurrent rendering senaryolarında tahmin edilmesi zor davranışlara neden olabilir.

Ref değişikliklerini genellikle:

- Event handler içerisinde.
- useEffect içerisinde.
- Callback fonksiyonlarında.

yapmalıyız.

İstisna: İlk oluşturma sırasında deterministik bir initialization yapılabilir.

### 4.3. Her Şeyi useRef'e Taşımayın

Gereksiz render oluşmasın diye state yerine ref kullanmak yanlış bir optimizasyon yaklaşımıdır.

Örneğin:

```jsx
const formDataRef = useRef({
	name: '',
	email: '',
	password: '',
});
```

Eğer bu değerler değiştikçe formun UI'ının güncellenmesi gerekiyorsa state kullanmak daha doğrudur.

### 4.4. useRef ile Performans Sorunlarını Gizlemeyin

Büyük bir component sürekli render ediliyorsa bütün state değerlerini ref'e taşımak sorunu çözmez.

Öncelikle şunları değerlendirmek gerekir:

- Gereksiz state güncellemeleri var mı?
- Component gereksiz yere render ediliyor mu?
- React.memo gerekli mi?
- useMemo veya useCallback gerçekten fayda sağlar mı?
- Component'leri daha küçük parçalara ayırabilir miyiz?

useRef, React.memo veya useMemo yerine geçen bir optimizasyon aracı değildir.

---

## 5. useRef, useState, useMemo ve useCallback Farkları

| Hook        | Temel amacı                       |
| ----------- | --------------------------------- |
| useState    | UI state yönetimi                 |
| useRef      | Render tetiklemeden değer saklama |
| useMemo     | Hesaplanan değeri cache'leme      |
| useCallback | Fonksiyon referansını cache'leme  |

Örnekler:

- Kullanıcının seçtiği tema: useState
- Aktif input elementini saklamak: useRef
- Büyük bir listenin filtrelenmiş sonucunu cache'lemek: useMemo
- Memoized child component'e stabil callback göndermek: useCallback

---

## 6. Hangi Durumda Hangi Hook Kullanılmalı?

Bir değer saklaman gerekiyor.

**Soru 1:** Bu değer değiştiğinde ekrandaki UI güncellenmeli mi?

- Evet: useState
- Hayır: useRef

**Soru 2:** Amaç hesaplama veya fonksiyon referansını optimize etmek mi?

- Hesaplanan değeri cache'lemek: useMemo
- Fonksiyon referansını cache'lemek: useCallback

### Karar Tablosu

| İhtiyaç                              | Tercih      |
| ------------------------------------ | ----------- |
| Kullanıcı input değerini göstermek   | useState    |
| DOM elementine erişmek               | useRef      |
| Timer ID saklamak                    | useRef      |
| Önceki değeri saklamak               | useRef      |
| Hesaplanmış listeyi cache'lemek      | useMemo     |
| Callback referansını korumak         | useCallback |
| Loading durumunu göstermek           | useState    |
| WebSocket instance saklamak          | useRef      |
| UI'da gösterilen mouse koordinatları | useState    |

---

## 7. İleri Seviye useRef Kullanım Alanları

Gerçek projelerde karşılaşabileceğimiz diğer kullanım alanları:

### WebSocket

WebSocket instance'ını ref içerisinde tutarak bağlantıyı component render'larından bağımsız yönetebiliriz.

### requestAnimationFrame

Animation frame ID'sini saklayıp gerektiğinde iptal edebiliriz.

### Canvas

Canvas DOM elementine erişerek React dışında çizim işlemleri yapabiliriz.

### Third-party Libraries

Chart.js, Mapbox gibi imperative API kullanan kütüphanelerin instance'larını saklayabiliriz.

### Uncontrolled Components

Form input değerlerini doğrudan DOM üzerinden okuyabiliriz.

Bunlar React ile browser API'leri veya React dışındaki sistemler arasında köprü kurduğumuz senaryolardır.

### Lazy Initialization

Önemli detay:

```jsx
const ref = useRef(new ExpensiveObject());
```

Bu kullanımda `ExpensiveObject` constructor'ı her render'da çalışır. Sadece ilk değer saklanıyor olsa bile constructor tekrar çağrılır.

Pahalı bir initialization varsa şu yaklaşım tercih edilebilir:

```jsx
const instanceRef = useRef(null);

if (instanceRef.current === null) {
	instanceRef.current = new ExpensiveObject();
}
```

Bu initialization deterministik olmalıdır.

---

## 8. Özet

| Soru                                       | Cevap              |
| ------------------------------------------ | ------------------ |
| Ref değişince render olur mu?              | Hayır              |
| Ref değeri render'lar arasında korunur mu? | Evet               |
| Her türlü veriyi saklayabilir mi?          | Evet               |
| UI state yerine kullanılmalı mı?           | Hayır              |
| DOM manipülasyonu için uygun mu?           | Evet               |
| Performans optimizasyonu sağlar mı?        | Uygun durumda evet |
| useMemo yerine geçer mi?                   | Hayır              |
| useCallback yerine geçer mi?               | Hayır              |

### En Önemli Çıkarım

useRef'i bir performans Hook'u olarak değil, React'in reaktif sisteminin dışında saklanması gereken değerler için bir araç olarak düşünmeliyiz.

Performans avantajı da bu yaklaşımın doğal sonucudur.

### Resmi React Kaynakları

- [React - useRef API Reference](https://react.dev/reference/react/useRef)
- [React - Referencing Values with Refs](https://react.dev/learn/referencing-values-with-refs)
- [React - Manipulating the DOM with Refs](https://react.dev/learn/manipulating-the-dom-with-refs)

### Önerilen Sonraki Konu

useRef + useEffect + useCallback kombinasyonunu öğrenmek.

Bu üçlüyü birlikte anlamak aşağıdaki problemleri çözmeyi kolaylaştırır:

- Stale closure
- Interval yönetimi
- API istekleri
- Event listener yönetimi
- DOM ve browser API etkileşimleri
