import { Link } from 'react-router-dom';
import './EstablishmentsTableRow.css';
import { Establishment } from '../models/establishment';
import { useFavourites } from '../context/FavouritesContext';

export const EstablishmentsTableRow: React.FC<{
  establishment: Establishment | null | undefined;
}> = ({ establishment }) => {
  const { isFavourite, toggleFavourite } = useFavourites();
  
  const id = establishment?.id ?? null;
  const name = establishment?.name ?? '';
  const rating = establishment?.rating ?? '';

  const checked = id !== null ? isFavourite(id) : false;

  function onToggle() {
    if (id === null || !name) return;
    toggleFavourite({ id, name, rating });
  }

  return (
    <tr className="establishment-row">
      <td>
        <input
            type="checkbox"
            aria-label={`fav-${id ?? 'unknown'}`}
            checked={checked}
            onChange={onToggle}
            style={{ marginRight: 8 }}
          />
      </td>
      <td><Link to={`establishments/${id}`} >{name}</Link></td>
      <td>{rating}</td>
    </tr>
  );
};
