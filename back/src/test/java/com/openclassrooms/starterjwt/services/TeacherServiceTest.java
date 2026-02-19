package com.openclassrooms.starterjwt.services;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.when;

import com.openclassrooms.starterjwt.models.Teacher;
import com.openclassrooms.starterjwt.repository.TeacherRepository;
import java.util.List;
import java.util.Optional;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class TeacherServiceTest {

    @Mock
    private TeacherRepository teacherRepository;

    @InjectMocks
    private TeacherService teacherService;

    private Teacher teacher1;
    private Teacher teacher2;

    @BeforeEach
    void setUp() {
        teacher1 = new Teacher();
        teacher1.setId(1L);
        teacher1.setFirstName("John");
        teacher1.setLastName("Doe");

        teacher2 = new Teacher();
        teacher2.setId(2L);
        teacher2.setFirstName("Jane");
        teacher2.setLastName("Smith");
    }

    @Test
    void shouldReturnAllTeachers() {
        when(teacherRepository.findAll()).thenReturn(
            List.of(teacher1, teacher2)
        );

        List<Teacher> teachers = teacherService.findAll();

        assertThat(teachers).hasSize(2);
        assertThat(teachers.get(0).getFirstName()).isEqualTo("John");
    }

    @Test
    void shouldReturnTeacherById() {
        when(teacherRepository.findById(1L)).thenReturn(Optional.of(teacher1));

        Teacher teacher = teacherService.findById(1L);

        assertThat(teacher).isNotNull();
        assertThat(teacher.getFirstName()).isEqualTo("John");
    }

    @Test
    void shouldReturnNullWhenTeacherNotFound() {
        when(teacherRepository.findById(99L)).thenReturn(Optional.empty());

        Teacher teacher = teacherService.findById(99L);

        assertThat(teacher).isNull();
    }
}
