// Handy payloads for our intercepts
const makeEstablishments = (idsTitles: Array<[string, string]>) => ({
  establishments: idsTitles.map(([id, name]) => ({
    FHRSID: id,
    BusinessName: name,
    RatingValue: '5',
  })),
  meta: {
    dataSource: 'stub',
    extractDate: '2025-01-01',
    itemCount: idsTitles.length,
    returncode: '200',
    totalCount: 1000,
    totalPages: 100,
    pageSize: 10,
    pageNumber: 1,
  },
  links: [{ rel: 'self', href: '#' }],
});
  
const authoritiesPayload = {
  authorities: [
    { LocalAuthorityId: '1', Name: 'Alpha Council' },
    { LocalAuthorityId: '2', Name: 'Beta Borough' },
  ],
  meta: { dataSource: 'stub', extractDate: '2025-01-01', itemCount: 2, returncode: '200', totalCount: 2, totalPages: 1, pageSize: 20, pageNumber: 1 },
  links: [{ rel: 'self', href: '#' }],
};
  
const detailPayload = {
  FHRSID: 100,
  AddressLine1: '10 Downing St',
  AddressLine2: '',
  AddressLine3: 'Westminster',
  AddressLine4: 'London',
  RatingValue: '5',
  RatingDate: '2023-08-12T18:54:03.333Z',
  BusinessName: 'Acme Cafe',
};
  
describe('App E2E: table navigation + authorities + detail', () => {
  const base = 'http://api.ratings.food.gov.uk';

  const interceptHomePage = () => {
    cy.intercept('GET', `${base}/Authorities/basic/1/20`, authoritiesPayload).as('getAuthorities');

    cy.intercept('GET', `${base}/Establishments/basic/1/10`, makeEstablishments([
      ['100', 'Acme Cafe'],
      ['101', 'Beta Bistro'],
      ['102', 'Gamma Grill'],
    ])).as('getBasicPage1');

    cy.intercept('GET', `${base}/Establishments/basic/2/10`, makeEstablishments([
      ['200', 'Delta Diner'],
      ['201', 'Echo Eatery'],
      ['202', 'Foxtrot Foods'],
    ])).as('getBasicPage2');

    cy.intercept(
      { method: 'GET', url: `${base}/Establishments*` },
      (req) => {
        const url = new URL(req.url);
        const pageNumber = url.searchParams.get('pageNumber');
        const pageSize = url.searchParams.get('pageSize');
        const la = url.searchParams.get('localAuthorityId');

        if (pageNumber === '1' && pageSize === '10' && la === '1') {
          req.reply(makeEstablishments([
            ['300', 'Alpha Ales'],
            ['301', 'Alpha Bakery'],
          ]));
        } else if (pageNumber === '2' && pageSize === '10' && la === '1') {
          req.reply(makeEstablishments([
            ['302', 'Alpha Cantina'],
          ]));
        } else {
          req.continue();
        }
      }
    ).as('searchEstablishments');
  };

  it('navigates next/previous pages and filters by authority, then opens detail and goes back', () => {
    interceptHomePage();

    cy.visit('/');

    cy.wait('@getAuthorities');
    cy.wait('@getBasicPage1');

    cy.get('table .establishment-row').should('have.length', 3);
    cy.contains('a', 'Acme Cafe').should('be.visible');

    cy.get('nav').contains('1');

    cy.get('nav').find('button').contains('+').click();
    cy.wait('@getBasicPage2');
    cy.get('table .establishment-row').should('have.length', 3);
    cy.contains('a', 'Delta Diner').should('be.visible');
    cy.get('nav').contains('2');

    cy.get('nav').find('button').contains('-').click();
    cy.wait('@getBasicPage1');
    cy.get('table .establishment-row').should('have.length', 3);
    cy.contains('a', 'Acme Cafe').should('be.visible');
    cy.get('nav').contains('1');

    cy.get('select[role="combobox"], select')
      .select('1');

    cy.get('table .establishment-row').should('have.length', 2);
    cy.contains('a', 'Alpha Ales').should('be.visible');
    cy.contains('a', 'Alpha Bakery').should('be.visible');
    cy.get('nav').contains('1');

    cy.get('nav').find('button').contains('+').click();

    cy.get('table .establishment-row').should('have.length', 1);
    cy.contains('a', 'Alpha Cantina').should('be.visible');
    cy.get('nav').contains('2');

    cy.intercept('GET', `${base}/Establishments/302`, detailPayload).as('getDetail');

    cy.contains('a', 'Alpha Cantina').click();
    cy.location('pathname').should('match', /\/establishments\/\d+$/);
    cy.wait('@getDetail');

    cy.contains('h2', /Establishment Details/i).should('be.visible');
    cy.contains(/Name:/i).parent().should('contain.text', 'Acme Cafe');
    cy.contains(/Rating:/i).parent().should('contain.text', '5');
    cy.contains(/Address:/i).parent().should('contain.text', '10 Downing St');
    cy.contains(/Date of Inspection:/i).should('exist');

    cy.contains('a', /^Back$/i).click();
    cy.location('pathname').should('eq', '/');

    cy.get('table .establishment-row').should('exist');
  });
});
  