import React from 'react';
import { useFavourites } from '../context/FavouritesContext';

export const FavouritesTable: React.FC = () => {
  const { favourites, removeFavourite } = useFavourites();

  return (
    <div style={{ margin: '24px 50px', padding: '12px', border: '1px solid #eee', borderRadius: 8, background: '#fff' }}>
      <strong>Favourites</strong>

      {favourites.length === 0 ? (
        <div style={{ color: '#666', marginTop: 8 }} data-testid="favourites-empty">
          No favourites yet — tick a few to compare.
        </div>
      ) : (
        <table style={{ marginTop: 8, width: '100%', maxWidth: 640 }}>
          <thead>
            <tr>
              <th style={{ textAlign: 'left' }}>Name</th>
              <th style={{ textAlign: 'left' }}>Rating</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {favourites.map(f => (
              <tr key={f.id}>
                <td>{f.name}</td>
                <td>{f.rating}</td>
                <td>
                  <button type="button" onClick={() => removeFavourite(f.id)} aria-label={`remove-${f.id}`}>
                    remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};
