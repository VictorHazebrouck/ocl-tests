package com.openclassrooms.starterjwt.controllers;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

import com.openclassrooms.starterjwt.SpringBootSecurityJwtApplication;
import com.openclassrooms.starterjwt.models.User;
import com.openclassrooms.starterjwt.repository.UserRepository;
import java.time.LocalDateTime;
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
class UserControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private UserRepository userRepository;

    private User user;

    @BeforeEach
    void setup() {
        userRepository.deleteAll();

        user = new User();
        user.setEmail("alice@example.com");
        user.setFirstName("Alice");
        user.setLastName("Smith");
        user.setPassword("password");
        user.setAdmin(false);
        user.setCreatedAt(LocalDateTime.now());
        user.setUpdatedAt(LocalDateTime.now());

        user = userRepository.save(user);
    }

    @Test
    @WithMockUser(username = "alice@example.com")
    void findById_success() throws Exception {
        mockMvc
            .perform(get("/api/user/" + user.getId()))
            .andExpect(status().isOk())
            .andExpect(jsonPath("$.id").value(user.getId()))
            .andExpect(jsonPath("$.email").value("alice@example.com"))
            .andExpect(jsonPath("$.firstName").value("Alice"))
            .andExpect(jsonPath("$.lastName").value("Smith"));
    }

    @Test
    @WithMockUser(username = "alice@example.com")
    void findById_notFound() throws Exception {
        mockMvc.perform(get("/api/user/9999")).andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser(username = "alice@example.com")
    void delete_success() throws Exception {
        mockMvc
            .perform(delete("/api/user/" + user.getId()))
            .andExpect(status().isOk());

        assert (userRepository.findById(user.getId()).isEmpty());
    }

    @Test
    @WithMockUser(username = "alice@example.com")
    void delete_notFound() throws Exception {
        mockMvc
            .perform(delete("/api/user/9999"))
            .andExpect(status().isNotFound());
    }

    @Test
    @WithMockUser(username = "bob@example.com")
    void delete_unauthorized() throws Exception {
        mockMvc
            .perform(delete("/api/user/" + user.getId()))
            .andExpect(status().isUnauthorized());
    }
}
