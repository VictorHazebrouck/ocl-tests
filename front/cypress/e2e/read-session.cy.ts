// import { mockSesstion } from "cypress/mocks/mocks";

describe("Read session spec", () => {
  it("Read session successful", () => {
    cy.login();
    cy.createSession();
    cy.readSession();

    cy.url().should("include", "/sessions/detail/1");
    // cy.url().should("include", "/sessions");
    // cy.get("p").should("contain.text", mockSesstion.description);
  });
});
