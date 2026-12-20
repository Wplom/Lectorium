import './SearchFilter.css'

function SearchFilter({ searchQuery, setSearchQuery }) {
    return (
        <div className="search-filter">
            <input 
                aria-label="Поиск по имени или дисциплине"
                type="text" 
                placeholder="Поиск по имени или дисциплине..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
                <button aria-label="Очистить поиск" className="clear-btn" onClick={() => setSearchQuery('')}>
                    ✕
                </button>
            )}
        </div>
    )
}

export default SearchFilter