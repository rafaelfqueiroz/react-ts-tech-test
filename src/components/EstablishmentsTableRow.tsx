import { Link } from 'react-router-dom';
import './EstablishmentsTableRow.css';
import { Establishment } from '../models/establishment';
import { useFavourites } from '../context/FavouritesContext';

export const EstablishmentsTableRow: React.FC<{
  establishment: Establishment;
}> = ({ establishment }) => {
  const { isFavourite, toggleFavourite } = useFavourites();
  
  const {id, name, rating}  = establishment;

  const checked = isFavourite(id);

  function onToggle() {
    toggleFavourite({ id, name, rating });
  }

  return (
    <tr className="establishment-row">
      <input
          type="checkbox"
          aria-label={`fav-${id ?? 'unknown'}`}
          checked={checked}
          onChange={onToggle}
          style={{ marginRight: 8 }}
        />
      <td><Link to={`establishments/${id}`} >{name}</Link></td>
      <td>{rating}</td>
    </tr>
  );
};
