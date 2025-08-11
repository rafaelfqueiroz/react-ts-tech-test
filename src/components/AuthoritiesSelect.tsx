import { ChangeEventHandler, useEffect, useState } from "react";
import { getAuthorities } from "../api/ratingsAPI";

export const AuthoritiesSelect: React.FC<{authorityId: string | undefined, onChange: ChangeEventHandler<HTMLSelectElement>}> = ({authorityId, onChange}) => {
  const [authorities, setAuthorities] = useState<{ [key: string]: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] =
    useState<{ message: string; [key: string]: string }>();

  useEffect(() => {
    setIsLoading(true)
    getAuthorities()
      .then(
        (result) => {
          setAuthorities(result?.authorities);
        }
      ).catch(
        (error) => {
          console.log("Failed to fetch authorities.", error);
          setError(error)
        } 
      ).finally(() => {
        setIsLoading(false)
      })
  }, []);

  if (error) {
    return <div>Error: {error.message}</div>;
  } else {
    return (
      <select value={authorityId} onChange={onChange} disabled={isLoading}>
        <option key={-1} value={-1}>Authorities</option>
        {
          authorities.map((at) => (
            <option key={at.LocalAuthorityId} value={at.LocalAuthorityId}>{at.Name}</option>
          ))
        }
      </select>
    )
  }
}