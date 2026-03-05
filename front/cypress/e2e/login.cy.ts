/// <reference types="cypress" />

import type { Session } from "../../src/app/core/models/session.interface";
import type { Teacher } from "../../src/app/core/models/teacher.interface";
import { login } from "../support/commands";

describe("Login spec", () => {
  it("Login successfull", () => {
    login();

    // cy.visit("/login");

    // cy.intercept("POST", "/api/auth/login", {
    //   body: {
    //     id: 1,
    //     username: "userName",
    //     firstName: "firstName",
    //     lastName: "lastName",
    //     admin: true,
    //   },
    // });

    // cy.intercept(
    //   {
    //     method: "GET",
    //     url: "/api/session",
    //   },
    //   [],
    // ).as("session");

    // cy.get("input[formControlName=email]").type("yoga@studio.com");
    // cy.get("input[formControlName=password]").type(`${"test!1234"}{enter}{enter}`);

    cy.url().should("include", "/sessions");

    const mockTeacher: Teacher = {
      id: 1,
      firstName: "John",
      lastName: "Doe",
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const mockSesstion: Session = {
      id: 1,
      date: new Date(),
      description: "MySession",
      name: "Hahahhaha",
      teacher_id: mockTeacher.id,
      users: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    //
    // click Create
    //
    cy.intercept(
      {
        method: "GET",
        url: "/api/teacher",
      },
      [mockTeacher],
    ).as("teachers");

    cy.intercept(
      {
        method: "post",
        url: "/api/session",
      },
      [],
    ).as("teachers");

    cy.intercept(
      {
        method: "get",
        url: "/api/session",
      },
      [mockSesstion],
    ).as("teachers");

    cy.get("button[routerlink=create]").click();
    cy.get("input[formControlName=name]").type(mockSesstion.name);
    cy.get("input[formControlName=date]").type(mockSesstion.date.toISOString().split("T")[0]);
    cy.get(".mat-mdc-form-field-type-mat-select > .mat-mdc-text-field-wrapper").click();
    cy.get("#mat-option-0").click();
    cy.get("#mat-input-4").type(mockSesstion.description);
    cy.get(
      "body > app-root > div > div > app-form > div > mat-card > mat-card-content > form > div > button",
    ).click();

    cy.url().should("include", "/sessions");
    cy.get("p").should("contain.text", mockSesstion.description);
  });

  it("CreateSesstion", () => {});
});
