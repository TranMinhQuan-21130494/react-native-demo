package nlu.mobile.demo_backend.entity;

import lombok.Getter;

@Getter
public class ApiResponse {
    private String status; // OK | FAIL
    private String message;

    public ApiResponse(String status, String message) {
        this.status = status;
        this.message = message;
    }
}
