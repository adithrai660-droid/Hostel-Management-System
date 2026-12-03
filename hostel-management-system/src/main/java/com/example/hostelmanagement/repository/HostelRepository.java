package com.example.hostelmanagement.repository;

import com.example.hostelmanagement.entity.HostelStudent;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface HostelRepository extends JpaRepository<HostelStudent, Long> {
    List<HostelStudent> findByPendingFeesGreaterThan(double amount);
    List<HostelStudent> findByRoomNumberIgnoreCase(String roomNumber);
    List<HostelStudent> findByAdmissionDateBetween(LocalDate start, LocalDate end);
}
