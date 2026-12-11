import { useState, useEffect, useRef, useMemo } from 'react';
import { useSearchParams } from 'react-router';
import MenuItem from '../components/MenuItem.jsx';

// The home page. The checkbox is stored in the address (/?veg=1), so it survives a reload.
const MenuPage = (props) => {
  const [search, setSearch] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const vegOnly = searchParams.get('veg') === '1';
  const searchInput = useRef(null);

  // Put the cursor in the search box when the page opens
  useEffect(() => {
    searchInput.current.focus();
  }, []);

  // Only recalculated when items, search or vegOnly change
  const visibleItems = useMemo(() => {
    const text = search.toLowerCase();
    return props.items
      .filter( item => item.name.toLowerCase().includes(text) )
      .filter( item => (vegOnly ? item.vegetarian : true) );
  }, [props.items, search, vegOnly]);

  return (
    <>
      <div className="search">
        <input
          ref={searchInput}
          type="search"
          placeholder="Search the menu…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <label>
          <input
            type="checkbox"
            checked={vegOnly}
            onChange={(e) => setSearchParams(e.target.checked ? { veg: '1' } : {})}
          /> Vegetarian only
        </label>
      </div>

      {props.loading && <p className="status">Loading the menu…</p>}
      {props.error && <p className="status status-error">{props.error}</p>}

      {visibleItems.map( item =>
        <MenuItem
          name={item.name}
          description={item.description}
          price={item.price}
          vegetarian={item.vegetarian}
          soldOut={item.soldOut}
          qty={item.qty}
          id={item.id}
          key={item.id.toString()}
          removeItem={props.onRemoveItem}
        />
      )}
    </>
  );
};

export default MenuPage;
