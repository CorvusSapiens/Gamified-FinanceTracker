package com.elec5619p5g1.finance_tracker.Services;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class FileService {
    @Value("${file.upload.path:/var/www/uploads/}")
    String UPLOAD_ROOT_PATH;

    @Value("${file.visit.path:/resources/}")
    String VISIT_PATH;

    @Transactional
    public String saveFile(MultipartFile file, String subDirectoryName) throws IOException {
        if (file.isEmpty()) {
            throw new IOException("File is empty");
        }

        String path = UPLOAD_ROOT_PATH + subDirectoryName + "/";
        if (!new File(path).exists()) {
            new File(path).mkdirs();
        }

        String originalFilename = file.getOriginalFilename();
        String extension = originalFilename.substring(originalFilename.lastIndexOf("."));
        String newFileName = subDirectoryName + "_" + UUID.randomUUID() + extension;

        Path targetPath = Paths.get(path + newFileName);
        Files.write(targetPath, file.getBytes());

        return VISIT_PATH + subDirectoryName + "/" + newFileName;
    }
}
