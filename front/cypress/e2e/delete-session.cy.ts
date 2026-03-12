// import { mockSesstion } from "cypress/mocks/mocks";

describe("Read session spec", () => {
  it("Read session successful", () => {
    cy.login();
    cy.createSession();
    cy.readSession();
    cy.deleteSession();

    cy.url().should("include", "/sessions");
  });
});
