import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { EstablishmentType, getEstablishmentDetail } from "../api/ratingsAPI";

export interface EstablishmentDetail {
  address?: string,
  rating?: string,
  dateOfInspection?: string
  name?: string
}

export const EstablishmentDetailPage = () => {
  const { id } = useParams();
  
  const [isLoading, setIsLoading] = useState(false);
  const [establishment, setEstablishment] = useState<EstablishmentDetail>({});
  const [error, setError] = useState("");
  
  useEffect(() => {
    setIsLoading(true);
    getEstablishmentDetail(id)
      .then((result: EstablishmentType) => {
        const dateOfInspection = new Date(result.RatingDate).toLocaleString('en-GB', {
          day: '2-digit',
          month: '2-digit',
          year: '2-digit',
        })
        const address = [
          result.AddressLine1,
          result.AddressLine2,
          result.AddressLine3,
          result.AddressLine4
        ].filter(Boolean).join(", ")
        const est: EstablishmentDetail = {
          address,
          dateOfInspection,
          rating: result.RatingValue,
          name: result.BusinessName
        }
        setEstablishment(est)
      })
      .catch((error) => {
        setError(error.message)
      })
      .finally(() => setIsLoading(false));
  }, [id]);

  if (error) {
    return (<div>{error}</div>)
  }
  return (
    <>
      <div>
        <h2>Establishment Details</h2>
        {
          isLoading 
          ? (<label>Loading...</label>)
          : (
            <div className="establishment-detail">
              <p><strong>Name:</strong> {establishment?.name}</p>
              <p><strong>Rating:</strong> {establishment?.rating}</p>
              <p><strong>Date of Inspection:</strong> {establishment?.dateOfInspection}</p>
              <p><strong>Address:</strong> {establishment?.address}</p>
            </div>
          )
        }
        <Link to="/">Back</Link>
      </div>
    </>
  )
}