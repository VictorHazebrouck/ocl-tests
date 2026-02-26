import { describe, beforeEach, afterEach, expect } from "@jest/globals";

import { AuthGuard } from "./auth.guard";
import { Router } from "@angular/router";
import { SessionService } from "../core/service/session.service";

describe("AuthGuard", () => {
  let guard: AuthGuard;

  const mockRouter = {
    navigate: jest.fn(),
  };

  const mockSessionService = {
    isLogged: false,
  };

  beforeEach(() => {
    guard = new AuthGuard(mockRouter as unknown as Router, mockSessionService as SessionService);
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
    expect(mockRouter.navigate).toHaveBeenCalledWith(["login"]);
  });
});
