// jest
import { describe, beforeEach, afterEach, expect, jest } from "@jest/globals";

import { of } from "rxjs";
import { MeComponent } from "./me.component";
import { UserService } from "../../core/service/user.service";
import { SessionService } from "../../core/service/session.service";
import { Router } from "@angular/router";
import { MatSnackBar } from "@angular/material/snack-bar";
import { TestBed } from "@angular/core/testing";

jest.mock("../../core/service/auth.service");
jest.mock("../../core/service/session.service");
jest.mock("../../core/service/user.service");
jest.mock("@angular/router");
jest.mock("@angular/material/snack-bar");

// spy on service

describe("MeComponent", () => {
  let component: MeComponent;
  let userService: jest.Mocked<UserService>;
  let sessionService: jest.Mocked<SessionService>;
  let router: jest.Mocked<Router>;
  let snackBar: jest.Mocked<MatSnackBar>;

  const mockUser = {
    id: 1,
    name: "John",
    token: "abc",
    admin: true,
    type: "",
    username: "",
    firstName: "",
    lastName: "",
    email: "",
    createdAt: new Date(),
    password: "",
  };

  beforeEach(() => {
    userService = new UserService() as jest.Mocked<UserService>;
    userService.getById.mockReturnValue(of(mockUser));
    userService.delete.mockReturnValue(of(undefined));

    sessionService = new SessionService() as jest.Mocked<SessionService>;
    sessionService.sessionInformation = mockUser;

    router = new Router() as jest.Mocked<Router>;
    snackBar = new MatSnackBar() as jest.Mocked<MatSnackBar>;

    TestBed.configureTestingModule({
      providers: [
        MeComponent,
        { provide: UserService, useValue: userService },
        { provide: SessionService, useValue: sessionService },
        { provide: Router, useValue: router },
        { provide: MatSnackBar, useValue: snackBar },
      ],
    });

    component = TestBed.inject(MeComponent);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should fetch user on init", () => {
    component.ngOnInit();

    expect(userService.getById).toHaveBeenCalledWith(mockUser.id.toString());
    expect(component.user).toEqual(mockUser);
  });

  it("should go back when back() is called", () => {
    const spyHistory = jest.spyOn(window.history, "back").mockImplementation(() => {});

    component.back();

    expect(spyHistory).toHaveBeenCalled();
    spyHistory.mockRestore();
  });

  it("should delete user and navigate to root", () => {
    component.delete();

    expect(userService.delete).toHaveBeenCalledWith(mockUser.id.toString());
    expect(snackBar.open).toHaveBeenCalled();
    expect(sessionService.logOut).toHaveBeenCalled();
    expect(router.navigate).toHaveBeenCalledWith(["/"]);
  });
});
