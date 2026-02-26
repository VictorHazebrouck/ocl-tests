import { describe, beforeEach, afterEach, expect } from "@jest/globals";

import { TestBed } from "@angular/core/testing";
import { Router } from "@angular/router";
import { UnauthGuard } from "./unauth.guard";
import { SessionService } from "../core/service/session.service";

describe("UnauthGuard", () => {
  let guard: UnauthGuard;
  let mockRouter: Router;
  let mockSessionService: SessionService;

  beforeEach(() => {
    // Mock Router
    mockRouter = {
      navigate: jest.fn(),
    } as unknown as Router;

    // Mock SessionService
    mockSessionService = {
      isLogged: false,
    } as unknown as SessionService;

    TestBed.configureTestingModule({
      providers: [
        UnauthGuard,
        { provide: Router, useValue: mockRouter },
        { provide: SessionService, useValue: mockSessionService },
      ],
    });

    guard = TestBed.inject(UnauthGuard);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should allow activation when user is not logged in", () => {
    mockSessionService.isLogged = false;

    const result = guard.canActivate();

    expect(result).toBe(true);
    expect(mockRouter.navigate).not.toHaveBeenCalled();
  });

  it("should block activation and redirect to rentals when user is logged in", () => {
    mockSessionService.isLogged = true;

    const result = guard.canActivate();

    expect(result).toBe(false);
    expect(mockRouter.navigate).toHaveBeenCalledTimes(1);
    expect(mockRouter.navigate).toHaveBeenCalledWith(["rentals"]);
  });
});
