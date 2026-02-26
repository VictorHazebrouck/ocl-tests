import { describe, beforeEach, afterEach, expect } from "@jest/globals";

import { TestBed } from "@angular/core/testing";
import { HttpClientTestingModule, HttpTestingController } from "@angular/common/http/testing";
import { SessionApiService } from "./session-api.service";
import { Session } from "../models/session.interface";

describe("SessionApiService", () => {
  let service: SessionApiService;
  let httpMock: HttpTestingController;

  const mockSession: Session = {
    id: 1,
    name: "Angular Training",
    description: "Learn Angular",
    date: new Date(),
    teacher_id: 10,
    users: [1, 2],
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });

    service = TestBed.inject(SessionApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensures no pending HTTP requests
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should get all sessions", () => {
    service.all().subscribe((sessions) => {
      expect(sessions.length).toBe(1);
      expect(sessions).toEqual([mockSession]);
    });

    const req = httpMock.expectOne("api/session");
    expect(req.request.method).toBe("GET");

    req.flush([mockSession]);
  });

  it("should get session detail", () => {
    service.detail("1").subscribe((session) => {
      expect(session).toEqual(mockSession);
    });

    const req = httpMock.expectOne("api/session/1");
    expect(req.request.method).toBe("GET");

    req.flush(mockSession);
  });

  it("should delete session", () => {
    service.delete("1").subscribe((response) => {
      expect(response).toBeNull();
    });

    const req = httpMock.expectOne("api/session/1");
    expect(req.request.method).toBe("DELETE");

    req.flush(null);
  });

  it("should create session (without id)", () => {
    service.create(mockSession).subscribe((session) => {
      expect(session).toEqual(mockSession);
    });

    const req = httpMock.expectOne("api/session");
    expect(req.request.method).toBe("POST");

    // id should NOT be sent in body
    const { id, ...expectedBody } = mockSession;
    expect(req.request.body).toEqual(expectedBody);

    req.flush(mockSession);
  });

  it("should update session", () => {
    service.update("1", mockSession).subscribe((session) => {
      expect(session).toEqual(mockSession);
    });

    const req = httpMock.expectOne("api/session/1");
    expect(req.request.method).toBe("PUT");
    expect(req.request.body).toEqual(mockSession);

    req.flush(mockSession);
  });

  it("should participate in session", () => {
    service.participate("1", "5").subscribe((response) => {
      expect(response).toBeNull();
    });

    const req = httpMock.expectOne("api/session/1/participate/5");
    expect(req.request.method).toBe("POST");
    expect(req.request.body).toBeNull();

    req.flush(null);
  });

  it("should unParticipate in session", () => {
    service.unParticipate("1", "5").subscribe((response) => {
      expect(response).toBeNull();
    });

    const req = httpMock.expectOne("api/session/1/participate/5");
    expect(req.request.method).toBe("DELETE");

    req.flush(null);
  });
});
