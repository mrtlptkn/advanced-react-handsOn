# Higher Order Component (HOC) ve Wrapper Component

Bu doküman, uygulamadaki `withSearchableList` örneği üzerinden **Higher Order Component (HOC)** kavramını ve **wrapper (sarmalayıcı) component** yaklaşımını anlatır.

| Dosya | Rol |
| --- | --- |
| `src/components/ui/List.tsx` | Sarmalanan (wrapped) component. Hiç değişmez. |
| `src/components/ui/withSearchableList.tsx` | HOC. List'e arama, sayaç, loading ve boş mesajı davranışları ekler. |
| `src/pages/HocDemo.tsx` | HOC'un kullanıldığı sayfa (`/hoc-demo` route'u). |
| `src/pages/UserList.tsx` | HOC **öncesi** aynı işin elle yazılmış hali (karşılaştırma için). |

---

## 1. HOC nedir?

HOC, **bir component'i parametre olarak alıp, ona yeni özellikler ekleyerek yeni bir component döndüren fonksiyondur.**

```tsx
const EnhancedComponent = withXxx(WrappedComponent);
```

- HOC bir **component değildir**, component üreten bir **fonksiyondur**.
- İsimlendirme geleneği `with` ile başlar: `withSearchableList`, `withAuth`, `withLoading`...
- Sarmalanan component'in koduna **dokunulmaz**. Davranış, composition (birleştirme) ile dışarıdan eklenir.

```
        withSearchableList
  List ───────────────────────►  SearchableList
 (items, renderItem, style)      (items, renderItem, style
                                  + searchBy, showCount,
                                  + loading, emptyMessage ...)
```

## 2. Wrapper component nedir?

HOC'un döndürdüğü yeni component, içinde orijinal component'i render eden bir **wrapper**'dır. Wrapper iki iş yapar:

1. Kendi işini yapar (state tutar, filtreler, input çizer, loading gösterir).
2. Asıl çizimi **orijinal component'e devreder** ve ona props'ları aktarır.

`withSearchableList.tsx` içindeki akış:

```tsx
return (
  <div>
    {searchBy && <input ... />}                 {/* wrapper'ın eklediği: arama kutusu */}
    {showCount && !loading && <Typography>…</Typography>}  {/* wrapper'ın eklediği: sayaç */}

    {loading ? (
      <Loading />                               {/* wrapper'ın eklediği: loading */}
    ) : filteredItems.length === 0 ? (
      <Typography>{emptyMessage}</Typography>   {/* wrapper'ın eklediği: boş mesaj */}
    ) : (
      <WrappedList {...listProps} items={filteredItems} />  {/* asıl liste: orijinal List */}
    )}
  </div>
);
```

---

## 3. Neden HOC? (Önce / Sonra)

### Önce: `UserList.tsx` (her sayfada tekrar eden kod)

Arama state'i, debounce, filtreleme ve `List` kullanımı sayfanın içinde elle yazılıyor:

```tsx
const [search, setSearch] = useState('');
const debouncedSearch = useDebounce(search, 300);

const filteredData = useMemo(() => {
  const term = debouncedSearch.trim().toLowerCase();
  return data?.filter(
    (user) =>
      user.name.toLowerCase().includes(term) ||
      user.username.toLowerCase().includes(term) ||
      user.email.toLowerCase().includes(term) ||
      user.address.city.toLowerCase().includes(term),
  );
}, [data, debouncedSearch]);

// ...
<input onChange={(e) => setSearch(e.target.value)} />
<List items={filteredData as User[]} renderItem={renderValue} />
```

`TodoList` gibi başka bir sayfada da arama gerekirse aynı 15-20 satır kopyalanır.

### Sonra: `HocDemo.tsx` (HOC ile)

```tsx
const SearchableList = withSearchableList(List);

<SearchableList
  items={data ?? []}
  renderItem={renderUser}
  searchBy={searchBy}
  showCount
  loading={loading}
/>
```

Arama state'i, debounce, filtreleme, loading ve boş liste durumları artık sayfada yok. Hepsi HOC'un içinde ve her liste için yeniden kullanılabilir.

---

## 4. Adım adım `withSearchableList`

### 4.1 Sarmalanan component: `List`

```tsx
// List.tsx
export type ListProps<T> = {
  items: T[];
  style?: React.CSSProperties;
  renderItem: (item: T, index: number) => React.ReactNode;
};

function List<T>({ items, renderItem, style }: ListProps<T>) { /* ... */ }

export default memo(List) as typeof List;
```

`List` arama, loading gibi şeyleri bilmez. Sadece `items` listesini `renderItem` ile çizer. HOC için hiçbir değişiklik yapılmadı.

### 4.2 HOC'un eklediği yeni props

```tsx
type SearchableExtraProps<T> = {
  searchBy?: (item: T) => string;  // hangi metne göre arama yapılacak; verilmezse arama kutusu çıkmaz
  searchPlaceholder?: string;
  debounceMs?: number;             // default 300ms
  showCount?: boolean;             // "3 / 10 kayıt"
  emptyMessage?: string;           // filtre sonucu boşsa mesaj
  loading?: boolean;               // true ise liste yerine <Loading />
};

// Yeni component'in props'u = HOC'un props'ları + List'in props'ları
export type SearchableListProps<T> = SearchableExtraProps<T> & ListProps<T>;
```

Intersection (`&`) sayesinde `SearchableList`, hem kendi props'larını hem de `List`'in props'larını (`items`, `renderItem`, `style`) kabul eder.

### 4.3 HOC fonksiyonu

```tsx
type ListComponent = <T>(props: ListProps<T>) => React.ReactNode;

function withSearchableList(WrappedList: ListComponent) {
  function SearchableList<T>({
    searchBy,
    searchPlaceholder = 'Ara...',
    debounceMs = 300,
    showCount = false,
    emptyMessage = 'Kayıt bulunamadı.',
    loading = false,
    ...listProps // items, renderItem, style -> List'e olduğu gibi aktarılır
  }: SearchableListProps<T>) {
    // ...
  }

  SearchableList.displayName = 'SearchableList';
  return memo(SearchableList) as typeof SearchableList;
}
```

Önemli noktalar:

| Konu | Açıklama |
| --- | --- |
| **Props ayrıştırma** | HOC kendi props'larını destructure eder, kalanını (`...listProps`) `List`'e aktarır. Böylece `List`'in props'ları değişse bile HOC kırılmaz. |
| **Generic `<T>`** | `SearchableList<T>` generic kalmalı. Aksi halde item tipi kaybolur ve `renderItem` içinde `user.name` gibi alanlara erişilemez. |
| **`memo(...) as typeof SearchableList`** | `memo` generic'i silmesin diye cast edilir (`List.tsx`'teki yaklaşımın aynısı). |
| **`displayName`** | React DevTools'ta component'i tanımak için. HOC'larda iyi bir alışkanlıktır. |

### 4.4 Wrapper'ın içindeki state ve filtreleme

```tsx
const [search, setSearch] = useState('');
const debouncedSearch = useDebounce(search, debounceMs);

const filteredItems = useMemo(() => {
  const term = debouncedSearch.trim().toLowerCase();

  if (!searchBy || !term) {
    return listProps.items;      // arama yoksa listeyi olduğu gibi ver
  }

  return listProps.items.filter((item) =>
    searchBy(item).toLowerCase().includes(term),
  );
}, [listProps.items, debouncedSearch, searchBy]);
```

- `useDebounce`: Her tuşa değil, yazmayı bıraktıktan `debounceMs` sonra filtreler.
- `useMemo`: `items`, `debouncedSearch` veya `searchBy` değişmedikçe filtreleme tekrar çalışmaz. Referans sabit kaldığı için `memo`'lu `List` de gereksiz render almaz.
- `searchBy`: HOC'u **herhangi bir veri tipi için** yeniden kullanılabilir yapan parçadır. HOC, `User` mı `Todo` mu bilmez; aranacak metni çağıran taraf söyler.

---

## 5. Kullanım: `HocDemo.tsx`

```tsx
// 1) HOC çağrısı modül seviyesinde
const SearchableList = withSearchableList(List);

function HocDemo() {
  const { data, loading, error } = useFetch<User[]>('users');

  // 2) Referansı sabit olan fonksiyonlar
  const renderUser = useCallback((user: User) => (
    <Row style={{ borderBottom: '1px solid #ccc', padding: '10px 0' }}>
      <Typography style={{ color: 'blue' }} variant="p">{user.name}</Typography>
      <Typography style={{ color: 'gray' }} variant="p">{user.email}</Typography>
      <Typography style={{ color: 'gray' }} variant="p">{user.address.city}</Typography>
    </Row>
  ), []);

  const searchBy = useCallback(
    (user: User) => `${user.name} ${user.username} ${user.email} ${user.address.city}`,
    [],
  );

  if (error) return <ErrorLabel message={error} />;

  // 3) Yeni component'i normal bir component gibi kullan
  return (
    <SearchableList
      items={data ?? []}
      renderItem={renderUser}
      searchBy={searchBy}
      searchPlaceholder="İsim, e-posta veya şehir ara..."
      showCount={true}
      loading={loading}
      emptyMessage="Aramanıza uygun kullanıcı bulunamadı."
    />
  );
}
```

Çıktıda şunlar gelir:

- Üstte arama kutusu (`searchBy` verildiği için)
- `3 / 10 kayıt` sayacı (`showCount`)
- Veri yüklenirken `<Loading />` (`loading`)
- Aramaya uyan kayıt yoksa `emptyMessage`
- Liste çizimi: hâlâ orijinal `List` + `renderUser`

### Aynı HOC başka bir tip için

`T` generic olduğu için `Todo` listesi de aynı HOC ile çalışır:

```tsx
// SearchableList zaten List'ten üretildi, tekrar withSearchableList(List) çağırmaya gerek yok.
<SearchableList
  items={todos}
  renderItem={(todo: Todo) => <span>{todo.title}</span>}
  searchBy={(todo: Todo) => todo.title}
/>
```

### Sadece bir özelliği kullanmak

`searchBy` verilmezse arama kutusu hiç çıkmaz. Yani aynı HOC, sadece loading + boş mesaj eklemek için de kullanılabilir:

```tsx
<SearchableList items={todos} renderItem={renderTodo} loading={loading} />
```

---

## 6. Dikkat edilmesi gerekenler

### 6.1 HOC'u render içinde çağırma

```tsx
// ❌ Yanlış: her render'da YENİ bir component tipi oluşur
function HocDemo() {
  const SearchableList = withSearchableList(List);
  return <SearchableList ... />;
}

// ✅ Doğru: modül seviyesinde, bir kez
const SearchableList = withSearchableList(List);
function HocDemo() { ... }
```

React her render'da farklı bir component tipi görürse eskisini unmount edip yenisini mount eder. Sonuç: arama kutusunun state'i sürekli sıfırlanır ve yazılan metin kaybolur.

### 6.2 Props referanslarını sabit tutma

`SearchableList` `memo`'lu olduğundan, `renderItem` ve `searchBy` her render'da yeni fonksiyon olursa memoization boşa gider. Bu yüzden `HocDemo` içinde ikisi de `useCallback` ile sarılıdır. `searchBy` değişirse HOC içindeki `useMemo` da her seferinde yeniden filtreler.

### 6.3 Generic tipi koruma

`function SearchableList<T>` ve `memo(...) as typeof SearchableList` satırları kaldırılırsa TypeScript `T` bilgisini kaybeder, `renderItem` içindeki `user` parametresi tipsiz kalır.

### 6.4 Props'ları aktarma

`<WrappedList {...listProps} items={filteredItems} />` satırında `items` özellikle **filtrelenmiş** liste ile ezilir. Diğer tüm props'lar (`renderItem`, `style`) olduğu gibi geçer.

---

## 7. HOC ve alternatifleri

| Yaklaşım | Ne zaman? |
| --- | --- |
| **HOC** (`withSearchableList`) | Var olan bir component'e, kodunu değiştirmeden, birden fazla yerde aynı ek davranışı vermek istediğimizde. |
| **Custom hook** (`useSearch`) | Sadece state/mantığı paylaşmak istediğimizde, görünümü (UI) her sayfa kendi çizer. Modern React'te çoğu durumda ilk tercih. |
| **Render props / children** | Wrapper'ın içinde neyin çizileceğini çağıran taraf belirlemek istediğinde. |

Bu projede mantık (arama + debounce + filtre) ve görünüm (input, sayaç, loading, boş mesaj) birlikte paylaşıldığı için HOC uygun bir seçimdir. Yalnızca mantık paylaşılacaksa `useSearch` gibi bir hook yeterli olurdu.

## 8. Denemek için

1. `npm run dev` ile uygulamayı başlat.
2. Üst menüden **HOC Demo** linkine tıkla (`/hoc-demo`).
3. Arama kutusuna isim, e-posta veya şehir yaz. Sayaç ve liste güncellenir.
4. React DevTools'ta `SearchableList` component'ini ve altındaki `List`'i gör.

## 9. Özet

- HOC = `component → yeni component` fonksiyonu.
- Wrapper component = HOC'un döndürdüğü, orijinal component'i içinde render eden katman.
- `withSearchableList(List)` ile `List`'e dokunmadan arama, sayaç, loading ve boş mesaj eklendi.
- HOC'u **modül seviyesinde** çağır, props referanslarını **sabit** tut, **generic** tipi koru.
