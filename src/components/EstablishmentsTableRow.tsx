import { Link } from 'react-router-dom';
import './EstablishmentsTableRow.css';
import { Establishment } from '../models/establishment';

export const EstablishmentsTableRow: React.FC<{
  establishment: Establishment | null | undefined;
}> = ({ establishment }) => {
  return (
    <tr className="establishment-row">
      <td><Link to={`establishments/${establishment?.id}`} >{establishment?.name}</Link></td>
      <td>{establishment?.rating}</td>
    </tr>
  );
};
