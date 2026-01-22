package com.example.backend.service;

import org.springframework.core.io.InputStreamResource;
import org.springframework.core.io.Resource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URI;
import java.net.URL;
import java.nio.file.Paths;

@Service
public class DownloadService {

    public ResponseEntity<Resource> downloadFile(String fileUrl) throws IOException {
        URL url = URI.create(fileUrl).toURL();
        HttpURLConnection connection = (HttpURLConnection) url.openConnection();
        connection.setRequestMethod("GET");

        // Follow redirects manually if needed, usually HttpURLConnection handles it but
        // good to be aware
        // connection.setInstanceFollowRedirects(true);

        InputStream inputStream = connection.getInputStream();
        InputStreamResource resource = new InputStreamResource(inputStream);

        String contentType = connection.getContentType();
        if (contentType == null) {
            contentType = "application/octet-stream";
        }

        String fileName = Paths.get(url.getPath()).getFileName().toString();
        if (fileName.isEmpty()) {
            fileName = "downloaded_file";
        }

        // Determine extension if missing from filename but present in content type
        // could be added here
        // For now, simple extraction.

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(contentType))
                .header(HttpHeaders.CONTENT_DISPOSITION, "attachment; filename=\"" + fileName + "\"")
                .body(resource);
    }
}
