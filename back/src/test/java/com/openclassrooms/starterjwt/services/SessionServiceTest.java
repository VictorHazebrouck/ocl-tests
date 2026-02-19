package com.openclassrooms.starterjwt.services;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.*;

import com.openclassrooms.starterjwt.exception.BadRequestException;
import com.openclassrooms.starterjwt.exception.NotFoundException;
import com.openclassrooms.starterjwt.models.Session;
import com.openclassrooms.starterjwt.models.Teacher;
import com.openclassrooms.starterjwt.models.User;
import com.openclassrooms.starterjwt.repository.SessionRepository;
import com.openclassrooms.starterjwt.repository.UserRepository;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class SessionServiceTest {

    @Mock
    private SessionRepository sessionRepository;

    @Mock
    private UserRepository userRepository;

    @InjectMocks
    private SessionService sessionService;

    private Session session;
    private User user;
    private Teacher teacher;

    @BeforeEach
    void setUp() {
        teacher = new Teacher();
        teacher.setId(1L);
        teacher.setFirstName("John");
        teacher.setLastName("Doe");

        user = new User();
        user.setId(1L);
        user.setFirstName("Alice");

        session = new Session();
        session.setId(1L);
        session.setName("Test sessino");
        session.setTeacher(teacher);
        session.setUsers(new ArrayList<>());
    }

    @Test
    void shouldCreateSession() {
        when(sessionRepository.save(session)).thenReturn(session);

        Session created = sessionService.create(session);

        assertThat(created).isNotNull();
        verify(sessionRepository).save(session);
    }

    @Test
    void shouldFindAllSessions() {
        when(sessionRepository.findAll()).thenReturn(List.of(session));

        List<Session> sessions = sessionService.findAll();

        assertThat(sessions).hasSize(1);
        verify(sessionRepository).findAll();
    }

    @Test
    void shouldGetSessionById() {
        when(sessionRepository.findById(1L)).thenReturn(Optional.of(session));

        Session found = sessionService.getById(1L);

        assertThat(found).isNotNull();
        verify(sessionRepository).findById(1L);
    }

    @Test
    void shouldReturnNullWhenSessionNotFound() {
        when(sessionRepository.findById(99L)).thenReturn(Optional.empty());

        Session found = sessionService.getById(99L);

        assertThat(found).isNull();
    }

    @Test
    void shouldUpdateSession() {
        when(sessionRepository.save(session)).thenReturn(session);

        Session updated = sessionService.update(1L, session);

        assertThat(updated).isNotNull();
        assertThat(updated.getId()).isEqualTo(1L);
        verify(sessionRepository).save(session);
    }

    @Test
    void shouldParticipateSuccessfully() {
        when(sessionRepository.findById(1L)).thenReturn(Optional.of(session));
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));
        when(sessionRepository.save(session)).thenReturn(session);

        sessionService.participate(1L, 1L);

        assertThat(session.getUsers()).contains(user);
        verify(sessionRepository).save(session);
    }

    @Test
    void shouldThrowNotFoundWhenParticipateSessionOrUserNotFound() {
        when(sessionRepository.findById(1L)).thenReturn(Optional.empty());
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));

        assertThatThrownBy(() ->
            sessionService.participate(1L, 1L)
        ).isInstanceOf(NotFoundException.class);
    }

    @Test
    void shouldThrowNotFoundWhenNull() {
        when(sessionRepository.findById(1L)).thenReturn(Optional.empty());
        when(userRepository.findById(1L)).thenReturn(Optional.empty());

        assertThatThrownBy(() ->
            sessionService.participate(1L, 1L)
        ).isInstanceOf(NotFoundException.class);
    }

    @Test
    void shouldThrowBadRequestWhenUserAlreadyParticipates() {
        session.getUsers().add(user);
        when(sessionRepository.findById(1L)).thenReturn(Optional.of(session));
        when(userRepository.findById(1L)).thenReturn(Optional.of(user));

        assertThatThrownBy(() ->
            sessionService.participate(1L, 1L)
        ).isInstanceOf(BadRequestException.class);
    }

    @Test
    void shouldRemoveParticipationSuccessfully() {
        session.getUsers().add(user);
        when(sessionRepository.findById(1L)).thenReturn(Optional.of(session));
        when(sessionRepository.save(session)).thenReturn(session);

        sessionService.noLongerParticipate(1L, 1L);

        assertThat(session.getUsers()).doesNotContain(user);
        verify(sessionRepository).save(session);
    }

    @Test
    void shouldThrowNotFoundWhenRemovingFromNonExistingSession() {
        when(sessionRepository.findById(1L)).thenReturn(Optional.empty());

        assertThatThrownBy(() ->
            sessionService.noLongerParticipate(1L, 1L)
        ).isInstanceOf(NotFoundException.class);
    }

    @Test
    void shouldThrowBadRequestWhenUserNotParticipating() {
        when(sessionRepository.findById(1L)).thenReturn(Optional.of(session));

        assertThatThrownBy(() ->
            sessionService.noLongerParticipate(1L, 1L)
        ).isInstanceOf(BadRequestException.class);
    }

    @Test
    void shouldDeleteById() {
        sessionService.delete(1L);

        verify(sessionRepository, times(1)).deleteById(1L);
        verifyNoMoreInteractions(sessionRepository);
    }
}
