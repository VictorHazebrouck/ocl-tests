import { describe, beforeEach, afterEach, expect } from "@jest/globals";

import { TestBed } from "@angular/core/testing";
import { HttpClientTestingModule, HttpTestingController } from "@angular/common/http/testing";
import { UserService } from "./user.service";
import type { User } from "../models/user.interface";

describe("UserService", () => {
  let service: UserService;
  let httpMock: HttpTestingController;

  const mockUser: User = {
    id: 1,
    email: "john@test.com",
    firstName: "John",
    lastName: "Doe",
    admin: true,
    password: "hashed-password",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });

    service = TestBed.inject(UserService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensures no pending HTTP calls
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should get user by id", () => {
    service.getById("1").subscribe((user) => {
      expect(user).toEqual(mockUser);
    });

    const req = httpMock.expectOne("api/user/1");
    expect(req.request.method).toBe("GET");

    req.flush(mockUser);
  });

  it("should delete user", () => {
    service.delete("1").subscribe((response) => {
      expect(response).toBeNull();
    });

    const req = httpMock.expectOne("api/user/1");
    expect(req.request.method).toBe("DELETE");

    req.flush(null);
  });
});
