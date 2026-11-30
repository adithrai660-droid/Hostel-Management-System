package com.example.hostelmanagement.controller;

import com.example.hostelmanagement.dto.StudentRequest;
import com.example.hostelmanagement.entity.HostelStudent;
import com.example.hostelmanagement.service.HostelService;
import jakarta.validation.Valid;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/v1/hostel-students")
public class HostelController {
    private final HostelService service;

    public HostelController(HostelService service) {
        this.service = service;
    }

    @GetMapping
    public List<HostelStudent> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public HostelStudent getOne(@PathVariable Long id) {
        return service.findById(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public HostelStudent create(@Valid @RequestBody StudentRequest request) {
        return service.create(request);
    }

    @PutMapping("/{id}")
    public HostelStudent update(@PathVariable Long id, @Valid @RequestBody StudentRequest request) {
        return service.update(id, request);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @GetMapping("/reports/pending-fees")
    public List<HostelStudent> pendingFees() {
        return service.pendingFees();
    }

    @GetMapping("/reports/room")
    public List<HostelStudent> room(@RequestParam String roomNo) {
        return service.roomOccupants(roomNo);
    }

    @GetMapping("/reports/admissions")
    public List<HostelStudent> admissions(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate start,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate end) {
        return service.admissions(start, end);
    }
}
