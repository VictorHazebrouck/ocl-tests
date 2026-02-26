import { describe, beforeEach, afterEach, expect } from "@jest/globals";
import { SessionService } from "./session.service";
import { SessionInformation } from "../models/sessionInformation.interface";

describe("SessionService", () => {
  let service: SessionService;

  const mockUser: SessionInformation = {
    token: "fake-token",
    type: "Bearer",
    id: 1,
    username: "johndoe",
    firstName: "John",
    lastName: "Doe",
    admin: true,
  };

  beforeEach(() => {
    service = new SessionService();
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should have initial state as logged out", (done) => {
    expect(service.isLogged).toBe(false);
    expect(service.sessionInformation).toBeUndefined();

    service.$isLogged().subscribe((value) => {
      expect(value).toBe(false);
      done();
    });
  });

  it("should log in user correctly", (done) => {
    service.$isLogged().subscribe((value) => {
      if (value) {
        expect(service.isLogged).toBe(true);
        expect(service.sessionInformation).toEqual(mockUser);
        done();
      }
    });

    service.logIn(mockUser);
  });

  it("should log out user correctly", (done) => {
    service.logIn(mockUser);

    service.$isLogged().subscribe((value) => {
      if (!value) {
        expect(service.isLogged).toBe(false);
        expect(service.sessionInformation).toBeUndefined();
        done();
      }
    });

    service.logOut();
  });
});
