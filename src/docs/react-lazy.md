# React Lazy Loading ve Suspense Kullanım Standartları

## 1. Amaç

React uygulamalarında uygulama boyutunun büyümesiyle birlikte JavaScript bundle boyutu da artmaktadır. Bu durum özellikle ilk sayfa yüklenmesinde (Initial Load) performans problemlerine neden olabilir.

React'in `lazy()` API'si ve `Suspense` bileşeni, uygulama kodunun ihtiyaç duyulduğu anda yüklenmesini sağlayarak bu problemin azaltılmasına yardımcı olur.

Bu dokümanın amacı:

- Page Component'lerin lazy loading ile ayrı chunk'lara bölünmesini sağlamak.
- Page içerisinde kullanılan büyük veya koşullu componentlerin bağımsız chunk'lar halinde yüklenmesini sağlamak.
- İlk yükleme performansını iyileştirmek.
- Lazy Loading kullanımında standart bir yaklaşım belirlemek.
- Gereksiz code splitting kullanımından kaçınmak.
- Kullanım sırasında ortaya çıkabilecek performans ve mimari problemlerini önlemek.

## 2. Lazy Loading Nedir?

Lazy Loading, uygulamanın ihtiyaç duymadığı JavaScript kodlarını başlangıçta yüklemek yerine ihtiyaç duyulduğu anda yüklemesidir.

React tarafında bu işlem genellikle üç temel teknolojiyle gerçekleştirilir:

- `React.lazy()`: Bir component'in dinamik olarak import edilmesini sağlar.
- `Suspense`: Lazy component yüklenirken gösterilecek loading arayüzünü belirler.
- `import()`: Bundler tarafından ayrı JavaScript chunk'ları oluşturulmasını sağlayan dinamik import mekanizmasıdır.

### Örnek

```jsx
import { lazy, Suspense } from 'react';

const UserProfile = lazy(
  () => import('./UserProfile')
);

function App() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <UserProfile />
    </Suspense>
  );
}


## Referanslar
React Official Documentation - lazy
React Official Documentation - Suspense
React - Code Splitting
web.dev - Code Splitting with React.lazy and Suspense

```
