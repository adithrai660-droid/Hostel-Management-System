package com.example.hostelmanagement.service;

import com.example.hostelmanagement.dto.StudentRequest;
import com.example.hostelmanagement.entity.HostelStudent;
import com.example.hostelmanagement.repository.HostelRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class HostelService {
    private final HostelRepository repository;

    public HostelService(HostelRepository repository) {
        this.repository = repository;
    }

    public List<HostelStudent> findAll() {
        return repository.findAll();
    }

    public HostelStudent findById(Long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found: " + id));
    }

    public HostelStudent create(StudentRequest request) {
        return repository.save(toEntity(request, new HostelStudent()));
    }

    public HostelStudent update(Long id, StudentRequest request) {
        HostelStudent student = findById(id);
        return repository.save(toEntity(request, student));
    }

    public void delete(Long id) {
        repository.delete(findById(id));
    }

    public List<HostelStudent> pendingFees() {
        return repository.findByPendingFeesGreaterThan(0);
    }

    public List<HostelStudent> roomOccupants(String roomNo) {
        if (roomNo == null || roomNo.isBlank()) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "roomNo is required");
        }
        return repository.findByRoomNumberIgnoreCase(roomNo.trim());
    }

    public List<HostelStudent> admissions(LocalDate start, LocalDate end) {
        if (start == null || end == null || end.isBefore(start)) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Provide valid start and end dates (end must not be before start)");
        }
        return repository.findByAdmissionDateBetween(start, end);
    }

    private HostelStudent toEntity(StudentRequest request, HostelStudent student) {
        double total = money(request.totalFees());
        double paid = money(request.feesPaid());
        if (paid > total) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Fees paid cannot exceed total fees");
        }
        student.setStudentName(request.studentName().trim());
        student.setRoomNumber(request.roomNumber().trim().toUpperCase());
        student.setAdmissionDate(request.admissionDate());
        student.setTotalFees(total);
        student.setFeesPaid(paid);
        student.setPendingFees(money(total - paid));
        return student;
    }

    private double money(double value) {
        return BigDecimal.valueOf(value).setScale(2, java.math.RoundingMode.HALF_UP).doubleValue();
    }
}
