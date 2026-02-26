import { describe, beforeEach, afterEach, expect } from "@jest/globals";

import { TestBed } from "@angular/core/testing";
import { HttpRequest, HttpHandlerFn, HttpEvent } from "@angular/common/http";
import { of } from "rxjs";
import { jwtInterceptor } from "./jwt.interceptor";
import { SessionService } from "../core/service/session.service";

describe("jwtInterceptor", () => {
  let mockSessionService: Partial<SessionService>;
  let next: jest.MockedFunction<HttpHandlerFn>;

  beforeEach(() => {
    mockSessionService = {
      isLogged: false,
      sessionInformation: undefined,
    };

    TestBed.configureTestingModule({
      providers: [{ provide: SessionService, useValue: mockSessionService }],
    });

    next = jest.fn().mockReturnValue(of({} as HttpEvent<unknown>));
  });

  it("should pass request unchanged when user is not logged", () => {
    const request = new HttpRequest("GET", "/api/test");

    TestBed.runInInjectionContext(() => {
      jwtInterceptor(request, next);
    });

    expect(next).toHaveBeenCalled();
    const calledRequest = next.mock.calls[0][0];

    expect(calledRequest.headers.has("Authorization")).toBe(false);
  });

  it("should add Authorization header when user is logged", () => {
    mockSessionService.isLogged = true;
    mockSessionService.sessionInformation = {
      token: "fake-token",
      type: "Bearer",
      id: 1,
      username: "john",
      firstName: "John",
      lastName: "Doe",
      admin: true,
    };

    const request = new HttpRequest("GET", "/api/test");

    TestBed.runInInjectionContext(() => {
      jwtInterceptor(request, next);
    });

    const calledRequest = next.mock.calls[0][0];

    expect(calledRequest.headers.get("Authorization")).toBe("Bearer fake-token");
  });
});
