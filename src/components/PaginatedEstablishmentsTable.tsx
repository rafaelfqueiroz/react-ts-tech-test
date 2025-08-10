import { useState, useEffect } from "react";
import { EstablishmentsTable } from "./EstablishmentsTable";
import { EstablishmentsTableNavigation } from "./EstablishmentsTableNavigation";
import { searchEstablishmentRatings } from "../api/ratingsAPI";
import { AuthoritiesSelect } from "./AuthoritiesSelect";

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
  const [establishments, setEstablishments] = useState<
    { [key: string]: string }[]
  >([]);
  const [pageNum, setPageNum] = useState(1);
  const [pageCount] = useState(100);
  const [isLoading, setIsLoading] = useState(false);
  const [authorityId, setAuthorityId] = useState<string>();

  useEffect(() => {
    setIsLoading(true);
    searchEstablishmentRatings(pageNum, authorityId).then(
      (result) => {
        setEstablishments(result?.establishments);
      },
      (error) => {
        setError(error);
      }
    ).finally(() => {
      setIsLoading(false)}
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authorityId]);

  async function handlePreviousPage() {
    pageNum > 1 && setPageNum(pageNum - 1);
    setIsLoading(true);
    searchEstablishmentRatings(pageNum, authorityId).then(
      (result) => {
        setEstablishments(result.establishments);
      },
      (error) => {
        setError(error);
      }
    ).finally(() => {
      setIsLoading(false)}
    );
  }

  async function handleNextPage() {
    pageNum < pageCount && setPageNum(pageNum + 1);
    setIsLoading(true);
    searchEstablishmentRatings(pageNum, authorityId).then(
      (result) => {
        setEstablishments(result.establishments);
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
