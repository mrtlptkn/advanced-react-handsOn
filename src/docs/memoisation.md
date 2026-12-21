markdown

# React Memoisation, Virtual DOM ve React Compiler

## 1. React'te Render Süreci

React'te bir component'in state veya props değerleri değiştiğinde yeniden render edilmesi gerekebilir.

Temel süreç:

1. State veya props değişikliği gerçekleşir.
2. Component yeniden çalıştırılır.
3. Yeni React Element ağacı oluşturulur.
4. Reconciliation aşamasında önceki ve yeni ağaç karşılaştırılır.
5. Gerekli DOM değişiklikleri commit aşamasında uygulanır.

**Önemli:** Bir component'in yeniden render edilmesi, gerçek DOM'un yeniden oluşturulacağı anlamına gelmez.

Render işlemi ile DOM güncellemesi birbirinden farklı süreçlerdir.

## 2. Memoisation Nedir?

Memoisation, daha önce hesaplanmış bir değerin veya render sonucunun tekrar kullanılmasını sağlayan optimizasyon yaklaşımıdır.

React'te üç temel araç bulunur:

### React.memo

Component'in props değerleri değişmediğinde gereksiz yere yeniden render edilmesini önlemeye çalışır.

```jsx
const UserCard = React.memo(({ user }) => {
	return <div>{user.name}</div>;
});
```

React.memo varsayılan olarak props değerlerini shallow comparison ile karşılaştırır.

Object ve array gibi referans tiplerinde referans değişikliği yeniden render edilmesine neden olabilir.

### useMemo

Pahalı hesaplamaların tekrar yapılmasını önlemek için hesaplanan değeri cache'ler.

```jsx
const filteredUsers = useMemo(() => {
	return users.filter((user) => user.active);
}, [users]);
```

`users` referansı değişmediği sürece hesaplama tekrar yapılmaz.

useMemo component'in render edilmesini engellemez; yalnızca hesaplamayı optimize eder.

### useCallback

Fonksiyon referansının gereksiz yere değişmesini önlemeye yardımcı olur.

```jsx
const handleClick = useCallback(() => {
	console.log('Clicked');
}, []);
```

Özellikle React.memo ile optimize edilmiş child component'lere callback gönderirken faydalıdır.

## 3. Memoisation ve Virtual DOM İlişkisi

Memoisation, React'in render ve reconciliation aşamalarındaki iş yükünü azaltabilir.

Parent component yeniden render olduğunda, normal şartlarda child component'ler de yeniden render edilebilir.

React.memo kullanıldığında props değerleri değişmeyen child component'lerin render işlemi atlanabilir.

Bunun avantajları:

- Gereksiz component fonksiyonlarının çalıştırılması önlenebilir.
- React element ağacının gereksiz oluşturulması azaltılabilir.
- Reconciliation işleminin iş yükü düşebilir.
- CPU kullanımı azaltılabilir.
- Büyük component ağaçlarında performans iyileştirilebilir.

Ancak memoisation, Virtual DOM'u doğrudan optimize eden bir mekanizma değildir. React'in render ve reconciliation sürecinde yapması gereken işleri azaltır.

## 4. Gereksiz Memoisation Kullanımının Dezavantajları

Memoisation her zaman performans kazandırmaz.

### 4.1. Ek işlem maliyeti

```jsx
const total = useMemo(() => {
	return price * quantity;
}, [price, quantity]);
```

Basit bir matematiksel işlem için useMemo kullanmak gereksizdir.

Çünkü dependency karşılaştırması ve cache yönetiminin de maliyeti vardır.

### 4.2. Bellek kullanımı

Memoisation önceki değerlerin ve referansların saklanmasını gerektirir.

Aşırı kullanım:

- Bellek tüketimini artırabilir.
- Cache yönetimi maliyeti oluşturabilir.
- Garbage collection davranışını etkileyebilir.

### 4.3. Kod karmaşıklığı

Gereksiz memoisation:

- Dependency yönetimini zorlaştırır.
- Kod okunabilirliğini azaltır.
- Bakım maliyetini artırır.
- Dependency kaynaklı hatalara neden olabilir.

### 4.4. Yanlış dependency kullanımı

```jsx
const result = useMemo(() => {
	return user.name + count;
}, [count]);
```

Burada user.name dependency listesinde bulunmadığı için user değiştiğinde eski değer kullanılabilir.

Doğru kullanım:

```jsx
const result = useMemo(() => {
	return user.name + count;
}, [user.name, count]);
```

### 4.5. Referans değişiklikleri

```jsx
const Child = React.memo(({ data }) => {
	return <div>{data.name}</div>;
});

function Parent() {
	const data = {
		name: 'Ahmet',
	};

	return <Child data={data} />;
}
```

Parent her render olduğunda yeni bir object oluşturur.

Dolayısıyla React.memo kullanılmasına rağmen Child yeniden render edilir.

## 5. Hangi Durumlarda Memoisation Kullanılmalı?

| Senaryo                            | Yaklaşım                        |
| ---------------------------------- | ------------------------------- |
| Basit matematiksel işlemler        | Genellikle useMemo gerekmez     |
| Büyük array filtreleme ve sıralama | useMemo değerlendirilebilir     |
| Pahalı component render işlemleri  | React.memo değerlendirilebilir  |
| Memoized child'a callback gönderme | useCallback değerlendirilebilir |
| Büyük component ağaçları           | Profiling sonrası optimizasyon  |
| Küçük ve basit component'ler       | Genellikle memoisation gerekmez |

Temel yaklaşım:

1. Component gerçekten sık render ediliyor mu?
2. Render işlemi performans açısından maliyetli mi?
3. Memoisation'ın kazancı kendi maliyetinden fazla mı?

Bu sorular değerlendirilmelidir.

## 6. React Compiler Nedir?

React Compiler, React uygulamalarındaki memoisation işlemlerini otomatik olarak gerçekleştirmeyi amaçlayan bir compiler teknolojisidir.

Geliştirilme ve yayınlanma süreci:

- Ekim 2024: React Conf'ta tanıtıldı.
- Ekim 2024: Public Beta yayınlandı.
- Aralık 2024: React 19 stable yayınlandı.
- Ekim 2025: React Compiler 1.0 stable yayınlandı.

React Compiler, React 19'un doğrudan bir parçası olarak değil, ayrı bir compiler aracı olarak sunulmuştur.

React 19'un yanı sıra React 18 ve React 17 projelerinde de gerekli uyumluluk koşulları sağlandığında kullanılabilir.

### React Compiler ne sağlar?

Manuel olarak yazdığımız:

```jsx
const filtered = useMemo(() => {
	return filterData(data);
}, [data]);

const handleClick = useCallback(() => {
	doSomething();
}, []);
```

gibi optimizasyonları uygun durumlarda otomatik gerçekleştirebilir.

Böylece manuel memoisation ihtiyacı azalır.

Ancak React Compiler kullanmak, mevcut bütün useMemo, useCallback ve React.memo kullanımlarını otomatik olarak silmek gerektiği anlamına gelmez.

## 7. Vite ile React Compiler Kullanımı

Vite ile oluşturulan React projelerinde React Compiler kullanılabilir.

Ancak standart Vite React template'inde Compiler'ın otomatik olarak aktif olması beklenmemelidir.

### Babel tabanlı entegrasyon

Gerekli paket:

```bash
npm install -D babel-plugin-react-compiler
```

Vite React plugin sürümüne uygun Babel yapılandırması yapılmalıdır.

Örnek yapılandırma:

```javascript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
	plugins: [
		react({
			babel: {
				plugins: ['babel-plugin-react-compiler'],
			},
		}),
	],
});
```

Not: Yapılandırma, kullanılan Vite React plugin sürümüne göre kontrol edilmelidir.

Resmî kurulum dokümantasyonu:

https://react.dev/learn/react-compiler/installation

### React Compiler kullanırken dikkat edilmesi gerekenler

- Compiler'ın projede gerçekten aktif olduğunu doğrula.
- React'in kurallarına uygun component ve hook kullan.
- Dependency ve referans yönetimini doğru yap.
- React DevTools ve Profiler ile performansı incele.
- Manuel memoisation kullanımını yalnızca ölçüm ve ihtiyaç doğrultusunda değerlendir.

## 8. Genel Sonuç

Memoisation, React performansını iyileştirmek için kullanılan önemli bir optimizasyon yaklaşımıdır.

Ancak her component'e React.memo, her fonksiyona useCallback ve her değişkene useMemo eklemek doğru bir yaklaşım değildir.

Doğru strateji:

1. Öncelikle component mimarisini doğru tasarla.
2. Gereksiz state yükseltmelerinden kaçın.
3. Gereksiz prop ve referans değişikliklerini azalt.
4. React Profiler ile performans problemlerini tespit et.
5. Gerçekten ihtiyaç duyulan noktalarda memoisation kullan.
6. React Compiler'ın otomatik optimizasyonlarından yararlan.

**Temel prensip:**

İyi performanslı bir React uygulaması, en fazla memoisation kullanılan uygulama değil; gereksiz render ve hesaplama maliyetlerinin doğru yönetildiği uygulamadır.
