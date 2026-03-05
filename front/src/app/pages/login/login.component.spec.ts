// jest
import { describe, beforeEach, afterEach, expect } from "@jest/globals";

import { of, throwError } from "rxjs";
import { LoginComponent } from "./login.component";
import { AuthService } from "../../core/service/auth.service";
import { SessionService } from "../../core/service/session.service";
import { Router } from "@angular/router";
import { TestBed } from "@angular/core/testing";
import { FormBuilder } from "@angular/forms";

jest.mock("../../core/service/auth.service");
jest.mock("../../core/service/session.service");
jest.mock("@angular/router");

describe("LoginComponent", () => {
  let component: LoginComponent;
  let authService: jest.Mocked<AuthService>;
  let sessionService: jest.Mocked<SessionService>;
  let router: jest.Mocked<Router>;

  const mockUser = {
    id: 1,
    name: "John",
    token: "abc",
    admin: true,
    type: "",
    username: "",
    firstName: "",
    lastName: "",
  };

  beforeEach(() => {
    authService = new AuthService() as jest.Mocked<AuthService>;
    authService.login.mockReset();

    sessionService = new SessionService() as jest.Mocked<SessionService>;
    sessionService.logIn.mockReset();

    router = new Router() as jest.Mocked<Router>;

    TestBed.configureTestingModule({
      providers: [
        LoginComponent,
        FormBuilder,
        { provide: AuthService, useValue: authService },
        { provide: SessionService, useValue: sessionService },
        { provide: Router, useValue: router },
      ],
    });

    component = TestBed.inject(LoginComponent);
  });

  it("should login successfully", () => {
    const loginRequest = { email: "test@example.com", password: "123" };
    component.form.setValue(loginRequest);

    authService.login.mockReturnValue(of(mockUser));

    component.submit();

    expect(authService.login).toHaveBeenCalledWith(loginRequest);
    expect(sessionService.logIn).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(["/sessions"]);
    expect(component.onError).toBe(false);
  });

  it("should handle login error", () => {
    const loginRequest = { email: "test@example.com", password: "123" };
    component.form.setValue(loginRequest);

    authService.login.mockReturnValue(throwError(() => new Error("fail")));

    component.submit();

    expect(authService.login).toHaveBeenCalledWith(loginRequest);
    expect(sessionService.logIn).not.toHaveBeenCalled();
    expect(router.navigate).not.toHaveBeenCalled();
    expect(component.onError).toBe(true);
  });
});
