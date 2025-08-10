export type EstablishmentsType = {
  establishments: {}[];
  meta: {
    dataSource: string;
    extractDate: string;
    itemCount: number;
    returncode: string;
    totalCount: number;
    totalPages: number;
    pageSize: number;
    pageNumber: number;
  };
  links: [
    {
      rel: string;
      href: string;
    }
  ];
};

export type AuthoritiesType = {
  authorities: {}[];
  meta: {
    dataSource: string;
    extractDate: string;
    itemCount: number;
    returncode: string;
    totalCount: number;
    totalPages: number;
    pageSize: number;
    pageNumber: number;
  };
  links: [
    {
      rel: string;
      href: string;
    }
  ];
}

export function getEstablishmentRatings(
  pageNum: number
): Promise<EstablishmentsType> {
  return fetch(
    `http://api.ratings.food.gov.uk/Establishments/basic/${pageNum}/10`,
    { headers: { "x-api-version": "2" } }
  ).then((res) => res.json());
}

export function searchEstablishmentRatings(
  pageNum: number,
  localAuthorityId: string | undefined
): Promise<EstablishmentsType> {
  const url = new URL("http://api.ratings.food.gov.uk/Establishments");
  url.searchParams.set("pageNumber", pageNum.toString());
  url.searchParams.set("pageSize", "10");
  if (localAuthorityId) {
    url.searchParams.set("localAuthorityId", localAuthorityId);
  }
  return fetch(
    url.toString(),
    { headers: { "x-api-version": "2" } }
  ).then((res) => res.json());
}

export function getAuthorities(): Promise<AuthoritiesType> {
  return fetch(
    `http://api.ratings.food.gov.uk/Authorities/basic/`,
    { headers: { "x-api-version": "2" } }
  ).then((res) => res.json())
}