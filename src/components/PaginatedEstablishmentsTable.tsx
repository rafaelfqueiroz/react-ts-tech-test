import { useState, useEffect } from "react";
import { EstablishmentsTable } from "./EstablishmentsTable";
import { EstablishmentsTableNavigation } from "./EstablishmentsTableNavigation";
import { EstablishmentsType, getEstablishmentRatings, searchEstablishmentRatings } from "../api/ratingsAPI";
import { AuthoritiesSelect } from "./AuthoritiesSelect";
import { Establishment } from "../models/establishment";

const tableStyle = {
  background: "#82C7AF",
  padding: "10px",
  width: "max-content",
  marginLeft: "50px",
  color: "white",
};

export const PaginatedEstablishmentsTable = () => {
  const [error, setError] =
    useState<{ message: string; [key: string]: string }>();
  const [establishments, setEstablishments] = useState<Establishment[]>([]);
  const [pageNum, setPageNum] = useState(1);
  const [pageCount] = useState(100);
  const [isLoading, setIsLoading] = useState(false);
  const [authorityId, setAuthorityId] = useState<string>();

  useEffect(() => {
    handleTableLoad()
  }, [authorityId, pageNum])

  async function handlePreviousPage() {
    pageNum > 1 && setPageNum(pageNum - 1);
  }

  async function handleNextPage() {
    pageNum < pageCount && setPageNum(pageNum + 1);
  }

  async function handleTableLoad() {
    let establishmentsResponse: Promise<EstablishmentsType>;
    setIsLoading(true)
    if (!authorityId || authorityId === "-1") {
      establishmentsResponse = getEstablishmentRatings(pageNum);
    } else {
      establishmentsResponse = searchEstablishmentRatings(pageNum, authorityId)
    }
    establishmentsResponse.then(
      (result) => {
        const est: Establishment[] = result?.establishments.map((e) => {
          return {
            id: e.FHRSID,
            name: e.BusinessName,
            rating: e.RatingValue
          } as Establishment;
        });
        setEstablishments(est);
      },
      (error) => {
        setError(error);
      }
    ).finally(() => {
      setIsLoading(false)}
    );
  }

  if (error) {
    return <div>Error: {error.message}</div>;
  } else {
    return (
      <div style={tableStyle}>
        <h2>Food Hygiene Ratings</h2>
        {
          (isLoading && <label>Loading...</label>)
        }
        <AuthoritiesSelect authorityId={authorityId} onChange={(e) => setAuthorityId(e.target.value)} />
        <EstablishmentsTable establishments={establishments} />
        <EstablishmentsTableNavigation
          pageNum={pageNum}
          pageCount={pageCount}
          onPreviousPage={handlePreviousPage}
          onNextPage={handleNextPage}
          isLoading={isLoading}
        />
      </div>
    );
  }
};
