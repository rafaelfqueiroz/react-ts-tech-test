import { Link } from 'react-router-dom';
import './EstablishmentsTableRow.css';

export const EstablishmentsTableRow: React.FC<{
  establishment: { [key: string]: string } | null | undefined;
}> = ({ establishment }) => {
  return (
    <tr className="establishment-row">
      <td><Link to={`establishments/${establishment?.FHRSID}`} >{establishment?.BusinessName}</Link></td>
      <td>{establishment?.RatingValue}</td>
    </tr>
  );
};
