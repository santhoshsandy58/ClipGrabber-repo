package com.example.backend.controller;

import com.example.backend.service.DownloadService;
import org.springframework.core.io.Resource;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;

@RestController
@RequestMapping("/api/download")
@CrossOrigin(origins = "http://localhost:5173") // Allow frontend
public class DownloadController {

    private final DownloadService downloadService;

    public DownloadController(DownloadService downloadService) {
        this.downloadService = downloadService;
    }

    @GetMapping
    public ResponseEntity<Resource> download(@RequestParam String url) {
        try {
            return downloadService.downloadFile(url);
        } catch (IOException e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
