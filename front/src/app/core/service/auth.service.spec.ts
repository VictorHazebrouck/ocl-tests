import { describe, beforeEach, afterEach, expect } from "@jest/globals";

import { TestBed } from "@angular/core/testing";
import { HttpClientTestingModule, HttpTestingController } from "@angular/common/http/testing";
import { AuthService } from "./auth.service";
import { LoginRequest } from "../models/loginRequest.interface";
import { RegisterRequest } from "../models/registerRequest.interface";
import { SessionInformation } from "src/app/core/models/sessionInformation.interface";

describe("AuthService", () => {
  let service: AuthService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });

    service = TestBed.inject(AuthService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should call register endpoint", () => {
    const mockRequest: RegisterRequest = {
      email: "test@test.com",
      password: "123456",
      firstName: "John",
      lastName: "Doe",
    };

    service.register(mockRequest).subscribe((response) => {
      expect(response).toBeUndefined();
    });

    const req = httpMock.expectOne("/api/auth/register");
    expect(req.request.method).toBe("POST");
    expect(req.request.body).toEqual(mockRequest);

    req.flush(null);
  });

  it("should call login endpoint and return session information", () => {
    const mockRequest: LoginRequest = {
      email: "test@test.com",
      password: "123456",
    };

    const mockResponse: SessionInformation = {
      token: "fake-jwt-token",
      type: "Bearer",
      id: 1,
      username: "John",
      firstName: "John",
      lastName: "Doe",
      admin: true,
    };

    service.login(mockRequest).subscribe((response) => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne("/api/auth/login");
    expect(req.request.method).toBe("POST");
    expect(req.request.body).toEqual(mockRequest);

    req.flush(mockResponse);
  });
});
