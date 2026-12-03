package com.example.hostelmanagement.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public record StudentRequest(
        @NotBlank(message = "Student name is required")
        @Size(max = 100, message = "Student name cannot exceed 100 characters")
        String studentName,

        @NotBlank(message = "Room number is required")
        @Pattern(regexp = "[A-Za-z0-9-]{1,10}", message = "Room number must be 1-10 letters, digits or hyphens")
        String roomNumber,

        @NotNull(message = "Admission date is required")
        @PastOrPresent(message = "Admission date cannot be in the future")
        LocalDate admissionDate,

        @NotNull(message = "Total fees are required")
        @DecimalMin(value = "0.0", message = "Total fees cannot be negative")
        Double totalFees,

        @NotNull(message = "Fees paid is required")
        @DecimalMin(value = "0.0", message = "Fees paid cannot be negative")
        Double feesPaid
) {}
