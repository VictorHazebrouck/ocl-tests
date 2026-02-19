package com.openclassrooms.starterjwt.controllers;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.openclassrooms.starterjwt.SpringBootSecurityJwtApplication;
import com.openclassrooms.starterjwt.dto.SessionDto;
import com.openclassrooms.starterjwt.models.Session;
import com.openclassrooms.starterjwt.models.Teacher;
import com.openclassrooms.starterjwt.repository.SessionRepository;
import com.openclassrooms.starterjwt.repository.TeacherRepository;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.Date;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.test.context.support.WithMockUser;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.context.junit.jupiter.SpringExtension;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest(classes = SpringBootSecurityJwtApplication.class)
@ExtendWith(SpringExtension.class)
@AutoConfigureMockMvc
@ActiveProfiles("test")
class SessionControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private SessionRepository sessionRepository;

    @Autowired
    private TeacherRepository teacherRepository;

    @Autowired
    private ObjectMapper objectMapper;

    private Session session;

    @BeforeEach
    void setup() {
        sessionRepository.deleteAll();

        session = new Session();
        session.setName("Integration Test Session");
        session.setDescription(
            "This session is created for integration tests."
        );
        session.setDate(new Date());
        session.setCreatedAt(LocalDateTime.now());
        session.setUpdatedAt(LocalDateTime.now());
        session = sessionRepository.save(session);
    }

    @Test
    @WithMockUser(username = "testuser")
    void findById_success() throws Exception {
        mockMvc
            .perform(get("/api/session/" + session.getId()))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(session.getId()))
            .andExpect(jsonPath("$.name").value("Integration Test Session"));
    }

    @Test
    @WithMockUser(username = "testuser")
    void findById_notFound() throws Exception {
        mockMvc
            .perform(get("/api/session/9999"))
            .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser(username = "testuser")
    void findAll_success() throws Exception {
        Session session2 = new Session();
        session2.setName("Second Session");
        session2.setDescription("Another session for testing.");
        session2.setDate(new Date());
        session2.setCreatedAt(LocalDateTime.now());
        session2.setUpdatedAt(LocalDateTime.now());
        sessionRepository.save(session2);

        mockMvc
            .perform(get("/api/session"))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.length()").value(2))
            .andExpect(jsonPath("$[0].name").value("Integration Test Session"))
            .andExpect(jsonPath("$[1].name").value("Second Session"));
    }

    @Test
    @WithMockUser(username = "testuser")
    void create_success() throws Exception {
        Teacher teacher = new Teacher();
        teacher.setFirstName("John");
        teacher.setLastName("Doe");
        teacher.setCreatedAt(LocalDateTime.now());
        teacher.setUpdatedAt(LocalDateTime.now());
        teacher = teacherRepository.save(teacher);

        SessionDto sessionDto = new SessionDto();
        sessionDto.setName("Created Session");
        sessionDto.setDescription("Created during integration test.");
        sessionDto.setDate(new Date());
        sessionDto.setTeacher_id(teacher.getId());
        sessionDto.setUsers(new ArrayList<>());

        mockMvc
            .perform(
                post("/api/session")
                    .contentType("application/json")
                    .content(objectMapper.writeValueAsString(sessionDto))
            )
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.name").value("Created Session"))
            .andExpect(jsonPath("$.teacher_id").value(teacher.getId()));
    }

    @Test
    @WithMockUser(username = "testuser")
    void delete_success() throws Exception {
        mockMvc
            .perform(delete("/api/session/" + session.getId()))
            .andExpect(status().isOk());
    }
}
