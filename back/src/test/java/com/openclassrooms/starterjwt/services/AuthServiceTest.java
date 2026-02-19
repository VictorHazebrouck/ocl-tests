package com.openclassrooms.starterjwt.services;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

import com.openclassrooms.starterjwt.models.User;
import com.openclassrooms.starterjwt.payload.request.LoginRequest;
import com.openclassrooms.starterjwt.payload.request.SignupRequest;
import com.openclassrooms.starterjwt.payload.response.JwtResponse;
import com.openclassrooms.starterjwt.payload.response.MessageResponse;
import com.openclassrooms.starterjwt.repository.UserRepository;
import com.openclassrooms.starterjwt.security.jwt.JwtUtils;
import com.openclassrooms.starterjwt.security.services.UserDetailsImpl;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private AuthenticationManager authenticationManager;

    @Mock
    private JwtUtils jwtUtils;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private AuthService authService;

    private User user;
    private UserDetailsImpl userDetails;
    private Authentication authentication;

    @BeforeEach
    void setUp() {
        user = new User();
        user.setId(1L);
        user.setEmail("alice@example.com");
        user.setFirstName("Alice");
        user.setLastName("Smith");
        user.setAdmin(true);
        user.setPassword("encoded-password");

        userDetails = UserDetailsImpl.builder()
            .id(1L)
            .username("alice@example.com")
            .firstName("Alice")
            .lastName("Smith")
            .admin(true)
            .password("encoded-password")
            .build();

        authentication = mock(Authentication.class);
    }

    @Test
    void shouldLoginSuccessfully() {
        LoginRequest request = new LoginRequest();
        request.setEmail("alice@example.com");
        request.setPassword("password");

        when(
            authenticationManager.authenticate(
                any(UsernamePasswordAuthenticationToken.class)
            )
        ).thenReturn(authentication);
        when(authentication.getPrincipal()).thenReturn(userDetails);
        when(jwtUtils.generateJwtToken(authentication)).thenReturn(
            "fake-jwt-token"
        );
        when(userRepository.findByEmail("alice@example.com")).thenReturn(
            Optional.of(user)
        );

        JwtResponse response = authService.login(request);

        assertThat(response).isNotNull();
        assertThat(response.getToken()).isEqualTo("fake-jwt-token");
        assertThat(response.getUsername()).isEqualTo("alice@example.com");
        assertThat(response.getAdmin()).isTrue();
    }

    @Test
    void shouldRegisterSuccessfully() {
        SignupRequest request = new SignupRequest();
        request.setEmail("new@example.com");
        request.setFirstName("Alice");
        request.setLastName("Smith");
        request.setPassword("password");

        when(userRepository.existsByEmail("new@example.com")).thenReturn(false);
        when(passwordEncoder.encode("password")).thenReturn("encoded-password");

        MessageResponse response = authService.register(request);

        assertThat(response).isNotNull();
        assertThat(response.getMessage()).isEqualTo(
            "User registered successfully!"
        );
        verify(userRepository, times(1)).save(any(User.class));
    }

    @Test
    void shouldFailRegisterWhenEmailExists() {
        SignupRequest request = new SignupRequest();
        request.setEmail("existing@example.com");
        request.setFirstName("Alice");
        request.setLastName("Smith");
        request.setPassword("password");

        when(userRepository.existsByEmail("existing@example.com")).thenReturn(
            true
        );

        MessageResponse response = authService.register(request);

        assertThat(response).isNotNull();
        assertThat(response.getMessage()).isEqualTo(
            "Error: Email is already taken!"
        );
        verify(userRepository, never()).save(any(User.class));
    }
}
