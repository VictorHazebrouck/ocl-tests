import { describe, beforeEach, afterEach, expect } from "@jest/globals";

import { TestBed } from "@angular/core/testing";
import { AppComponent } from "./app.component";
import { Router } from "@angular/router";
import { SessionService } from "./core/service/session.service";
import { AuthService } from "./core/service/auth.service";
import { of } from "rxjs";

describe("AppComponent", () => {
  let component: AppComponent;
  let mockRouter: Partial<Router>;
  let mockSessionService: Partial<SessionService>;
  let mockAuthService: Partial<AuthService>;

  beforeEach(() => {
    mockRouter = { navigate: jest.fn() };
    mockSessionService = {
      $isLogged: jest.fn().mockReturnValue(of(true)),
      logOut: jest.fn(),
    };
    mockAuthService = {};

    TestBed.configureTestingModule({
      providers: [
        AppComponent,
        { provide: Router, useValue: mockRouter },
        { provide: SessionService, useValue: mockSessionService },
        { provide: AuthService, useValue: mockAuthService },
      ],
    });

    component = TestBed.inject(AppComponent);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should return observable from sessionService.$isLogged", (done) => {
    component.$isLogged().subscribe((logged) => {
      expect(mockSessionService.$isLogged).toHaveBeenCalled();
      expect(logged).toBe(true);
      done();
    });
  });

  it("should log out and navigate to root", () => {
    component.logout();

    expect(mockSessionService.logOut).toHaveBeenCalled();
    expect(mockRouter.navigate).toHaveBeenCalledWith([""]);
  });
});
