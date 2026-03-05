import { describe, beforeEach, afterEach, expect } from "@jest/globals";

import { TestBed } from "@angular/core/testing";
import { Router } from "@angular/router";
import { AuthGuard } from "./auth.guard";
import { SessionService } from "../core/service/session.service";

jest.mock("@angular/router");

describe("AuthGuard", () => {
  let guard: AuthGuard;
  let mockRouter: jest.Mocked<Router>;
  let mockSessionService: SessionService;

  beforeEach(() => {
    mockRouter = new Router() as jest.Mocked<Router>;

    // Mock the SessionService
    mockSessionService = {
      isLogged: false,
    } as unknown as SessionService;

    TestBed.configureTestingModule({
      providers: [
        AuthGuard,
        { provide: Router, useValue: mockRouter },
        { provide: SessionService, useValue: mockSessionService },
      ],
    });

    guard = TestBed.inject(AuthGuard);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should allow activation when user is logged in", () => {
    mockSessionService.isLogged = true;

    const result = guard.canActivate();

    expect(result).toBe(true);
    expect(mockRouter.navigate).not.toHaveBeenCalled();
  });

  it("should block activation and redirect to login when user is not logged in", () => {
    mockSessionService.isLogged = false;

    const result = guard.canActivate();

    expect(result).toBe(false);
    expect(mockRouter.navigate).toHaveBeenCalledTimes(1);
    expect(mockRouter.navigate).toHaveBeenCalledWith(["login"]);
  });
});
