import { describe, beforeEach, afterEach, expect } from "@jest/globals";

import { UnauthGuard } from "./unauth.guard";
import { Router } from "@angular/router";
import { SessionService } from "../core/service/session.service";

describe("UnauthGuard", () => {
  let guard: UnauthGuard;

  const mockRouter = {
    navigate: jest.fn(),
  };

  const mockSessionService = {
    isLogged: false,
  };

  beforeEach(() => {
    guard = new UnauthGuard(mockRouter as unknown as Router, mockSessionService as SessionService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should allow activation when user is NOT logged in", () => {
    mockSessionService.isLogged = false;

    const result = guard.canActivate();

    expect(result).toBe(true);
    expect(mockRouter.navigate).not.toHaveBeenCalled();
  });

  it("should block activation and redirect to rentals when user IS logged in", () => {
    mockSessionService.isLogged = true;

    const result = guard.canActivate();

    expect(result).toBe(false);
    expect(mockRouter.navigate).toHaveBeenCalledWith(["rentals"]);
  });
});
