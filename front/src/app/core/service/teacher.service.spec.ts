import { describe, beforeEach, afterEach, expect } from "@jest/globals";

import { TestBed } from "@angular/core/testing";
import { HttpClientTestingModule, HttpTestingController } from "@angular/common/http/testing";
import { TeacherService } from "./teacher.service";
import { Teacher } from "../models/teacher.interface";

describe("TeacherService", () => {
  let service: TeacherService;
  let httpMock: HttpTestingController;

  const mockTeacher: Teacher = {
    id: 1,
    firstName: "John",
    lastName: "Doe",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
    });

    service = TestBed.inject(TeacherService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // ensure no pending requests
  });

  it("should be created", () => {
    expect(service).toBeTruthy();
  });

  it("should get all teachers", () => {
    service.all().subscribe((teachers) => {
      expect(teachers.length).toBe(1);
      expect(teachers).toEqual([mockTeacher]);
    });

    const req = httpMock.expectOne("api/teacher");
    expect(req.request.method).toBe("GET");

    req.flush([mockTeacher]);
  });

  it("should get teacher detail", () => {
    service.detail("1").subscribe((teacher) => {
      expect(teacher).toEqual(mockTeacher);
    });

    const req = httpMock.expectOne("api/teacher/1");
    expect(req.request.method).toBe("GET");

    req.flush(mockTeacher);
  });
});
