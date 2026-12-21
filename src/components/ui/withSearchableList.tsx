import { memo, useMemo, useState } from 'react';
import useDebounce from '../../hooks/useDebounce';
import { type ListProps } from './List';
import Loading from './Loading';
import Typography from './Typography';

// HIGH ORDER COMPONENT (HOC) NEDİR?
// HOC, bir component'i parametre olarak alıp, ona yeni özellikler ekleyerek YENİ bir component döndüren fonksiyondur.
//   const EnhancedComponent = withXxx(WrappedComponent);
// Mevcut component'in koduna dokunmadan (List.tsx değişmeden) davranış eklemenin bir yoludur (composition).
// Bu örnekte List componentine şu özellikleri ekliyoruz:
//   1. Arama kutusu (debounce'lu)       -> searchBy
//   2. Kayıt sayısı göstergesi          -> showCount
//   3. Boş liste mesajı                 -> emptyMessage
//   4. Loading durumu                   -> loading
// List'in kendi propsları (items, renderItem, style) olduğu gibi çalışmaya devam eder.

// HOC'un List'e eklediği yeni propslar.
type SearchableExtraProps<T> = {
	// Bir item'ın içinde hangi metne göre arama yapılacağını söyler. Verilmezse arama kutusu gösterilmez.
	// Örn: (user) => `${user.name} ${user.email}`
	searchBy?: (item: T) => string;
	searchPlaceholder?: string;
	debounceMs?: number; // arama için bekleme süresi (default 300ms)
	showCount?: boolean; // "3 / 10 kayıt" bilgisini gösterir
	emptyMessage?: string; // filtre sonucu boşsa gösterilecek mesaj
	loading?: boolean; // true ise liste yerine Loading gösterilir
};

// Yeni component'in propsları = List propsları + HOC'un eklediği propslar (intersection type)
export type SearchableListProps<T> = SearchableExtraProps<T> & ListProps<T>;

// Sarmalanacak component'in tipi. List generic bir function olduğu için (<T>) bu tipi elle tanımlıyoruz.
// "typeof List" de kullanılabilirdi ama bu tip, List ile aynı props sözleşmesine uyan her componenti kabul eder.
type ListComponent = <T>(props: ListProps<T>) => React.ReactNode;

// withSearchableList ile List componentine yeni davranışlar kazandırdık. Artık elimizde generic çalışan search edilebilir bir Liste component tasarımı var.

function withSearchableList(WrappedList: ListComponent) {
	// Generic <T> bu function'da da korunmalı, aksi halde item tipi kaybolur ve renderItem'da user.name gibi alanlara erişemeyiz.
	function SearchableList<T>({
		searchBy,
		searchPlaceholder = 'Ara...',
		debounceMs = 300,
		showCount = false,
		emptyMessage = 'Kayıt bulunamadı.',
		loading = false,
		...listProps // items, renderItem, style -> bunlar List'e olduğu gibi aktarılacak, ...extraProps
	}: SearchableListProps<T>) {
		const [search, setSearch] = useState('');
		const debouncedSearch = useDebounce(search, debounceMs);

		console.log('...listProps', listProps);
		console.log('searchBy');
		console.log('showCount', showCount);

		// items ve debouncedSearch değişmedikçe filtreleme tekrar çalışmaz. Ayrıca referans sabit kaldığı için memo'lu List gereksiz render almaz.
		const filteredItems = useMemo(() => {
			const term = debouncedSearch.trim().toLowerCase();

			if (!searchBy || !term) {
				return listProps.items;
			}

			return listProps.items.filter((item) => {
				console.log('item', item, searchBy(item).toLowerCase());
				searchBy(item).toLowerCase().includes(term);
			});
		}, [listProps.items, debouncedSearch, searchBy]); // bunlardan biri değişirse o zaman filtered items değişir. // bunlardan biri değişene kadar memoize edelim

		return (
			<div>
				{searchBy && (
					<input
						value={search}
						placeholder={searchPlaceholder}
						onChange={(e) => setSearch(e.target.value)}
						style={{ padding: 6, width: 250, marginBottom: 8 }}
					/>
				)}

				{showCount && !loading && (
					<Typography variant="body" style={{ color: 'gray' }}>
						{filteredItems.length} / {listProps.items.length} kayıt
					</Typography>
				)}

				{loading ? (
					<Loading />
				) : filteredItems.length === 0 ? (
					<Typography variant="p" style={{ color: 'gray', padding: 20 }}>
						{emptyMessage}
					</Typography>
				) : (
					// Asıl liste görünümü hâlâ orijinal List componenti tarafından çiziliyor.
					<WrappedList {...listProps} items={filteredItems} />
					// <List items={} renderItem={} />
				)}
			</div>
		);
	}

	// React DevTools'ta "SearchableList(List)" şeklinde görünmesi için (HOC'larda debug için iyi bir alışkanlık)
	SearchableList.displayName = 'SearchableList';

	// List'te olduğu gibi generic'i korumak için cast ediyoruz.
	return memo(SearchableList) as typeof SearchableList;
}

export default withSearchableList;

// Kullanım:
//   const SearchableList = withSearchableList(List);
//   <SearchableList items={users} renderItem={renderUser} searchBy={(u) => u.name} showCount />
