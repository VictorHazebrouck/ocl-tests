import { expect } from "@jest/globals";

import { HttpClientModule } from "@angular/common/http";
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { MatSnackBar, MatSnackBarModule } from "@angular/material/snack-bar";
import { RouterTestingModule } from "@angular/router/testing";
import { ActivatedRoute, Router } from "@angular/router";
import { of } from "rxjs";

import { DetailComponent } from "./detail.component";
import { SessionService } from "../../../../core/service/session.service";
import { SessionApiService } from "../../../../core/service/session-api.service";
import { TeacherService } from "../../../../core/service/teacher.service";
import { FormComponent } from "../form/form.component";
import { MatCardModule } from "@angular/material/card";
import { MatIconModule } from "@angular/material/icon";
import { MatFormFieldModule } from "@angular/material/form-field";
import { MatInputModule } from "@angular/material/input";
import { ReactiveFormsModule } from "@angular/forms";
import { MatSelectModule } from "@angular/material/select";
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from "@angular/platform-browser/animations";

describe("DetailComponent", () => {
  let component: DetailComponent;
  let fixture: ComponentFixture<DetailComponent>;

  const mockSession = {
    id: 1,
    name: "Test",
    date: new Date(),
    teacher_id: 10,
    description: "desc",
    users: [1], // user participates
  };

  const mockTeacher = {
    id: 10,
    firstName: "John",
    lastName: "Doe",
  };

  const mockSessionService = {
    sessionInformation: {
      admin: true,
      id: 1,
    },
  };

  const mockApi = {
    detail: jest.fn(),
    delete: jest.fn(),
    participate: jest.fn(),
    unParticipate: jest.fn(),
  };

  const mockTeacherService = {
    detail: jest.fn(),
  };

  const mockSnackBar = {
    open: jest.fn(),
  };

  const mockRouter = {
    navigate: jest.fn(),
  };

  const mockActivatedRoute = {
    snapshot: {
      paramMap: {
        get: jest.fn().mockReturnValue("1"),
      },
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        DetailComponent,
        RouterTestingModule,
        NoopAnimationsModule, // ✅ critical
      ],
      providers: [
        { provide: SessionService, useValue: mockSessionService },
        { provide: SessionApiService, useValue: mockApi },
        { provide: TeacherService, useValue: mockTeacherService },
        { provide: MatSnackBar, useValue: { open: jest.fn() } }, // ✅ mock
        { provide: Router, useValue: mockRouter },
        { provide: ActivatedRoute, useValue: mockActivatedRoute },
      ],
    })
      .overrideComponent(DetailComponent, {
        set: {
          imports: [], // ✅ removes MaterialModule
          styles: [], // ✅ prevents CSS parsing
        },
      })
      .compileComponents();

    fixture = TestBed.createComponent(DetailComponent);
    component = fixture.componentInstance;
  });

  it("should create", () => {
    expect(component).toBeTruthy();
  });

  it("should fetch session on init", () => {
    mockApi.detail.mockReturnValue(of(mockSession));
    mockTeacherService.detail.mockReturnValue(of(mockTeacher));

    component.ngOnInit();

    expect(mockApi.detail).toHaveBeenCalledWith("1");
    expect(component.session).toEqual(mockSession);
    expect(component.teacher).toEqual(mockTeacher);
    expect(component.isParticipate).toBe(true);
  });

  it("should delete session and navigate", () => {
    mockApi.delete.mockReturnValue(of({}));

    component.delete();

    expect(mockApi.delete).toHaveBeenCalledWith("1");
    // expect(mockSnackBar.open).toHaveBeenCalledWith("Session deleted !", "Close", {
    //   duration: 3000,
    // });
    expect(mockRouter.navigate).toHaveBeenCalledWith(["sessions"]);
  });

  it("should participate and refresh session", () => {
    mockApi.participate.mockReturnValue(of({}));
    const spyFetch = jest.spyOn<any, any>(component, "fetchSession");

    component.participate();

    expect(mockApi.participate).toHaveBeenCalledWith("1", "1");
    expect(spyFetch).toHaveBeenCalled();
  });

  it("should unParticipate and refresh session", () => {
    mockApi.unParticipate.mockReturnValue(of({}));
    const spyFetch = jest.spyOn<any, any>(component, "fetchSession");

    component.unParticipate();

    expect(mockApi.unParticipate).toHaveBeenCalledWith("1", "1");
    expect(spyFetch).toHaveBeenCalled();
  });

  it("should call window.history.back", () => {
    const spy = jest.spyOn(window.history, "back");

    component.back();

    expect(spy).toHaveBeenCalled();
  });

  it("should set isParticipate to false if user not in session", () => {
    const sessionWithoutUser = { ...mockSession, users: [2] };

    mockApi.detail.mockReturnValue(of(sessionWithoutUser));
    mockTeacherService.detail.mockReturnValue(of(mockTeacher));

    component.ngOnInit();

    expect(component.isParticipate).toBe(false);
  });
});
