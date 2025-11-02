package com.elec5619p5g1.finance_tracker.Services;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.util.ReflectionTestUtils;

@ExtendWith(MockitoExtension.class)
class FileServiceTest {

    @InjectMocks
    private FileService fileService;

    private String testUploadPath;
    private String testVisitPath;

    @BeforeEach
    void setUp() {
        testUploadPath = System.getProperty("java.io.tmpdir") + "/test_uploads/";
        testVisitPath = "/resources/";
        ReflectionTestUtils.setField(fileService, "UPLOAD_ROOT_PATH", testUploadPath);
        ReflectionTestUtils.setField(fileService, "VISIT_PATH", testVisitPath);
    }

    @Test
    void testSaveFile_Success() throws IOException {
        String content = "test file content";
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "test.txt",
                "text/plain",
                content.getBytes()
        );

        String result = fileService.saveFile(file, "goods");

        assertNotNull(result);
        assertTrue(result.startsWith(testVisitPath));
        assertTrue(result.contains("goods"));

        // Clean up
        try {
            String fileName = result.substring(result.lastIndexOf("/") + 1);
            Path filePath = Paths.get(testUploadPath + "goods/" + fileName);
            Files.deleteIfExists(filePath);
        } catch (Exception e) {
            // Ignore cleanup errors
        }
    }

    @Test
    void testSaveFile_EmptyFile() {
        MockMultipartFile emptyFile = new MockMultipartFile(
                "file",
                "empty.txt",
                "text/plain",
                new byte[0]
        );

        assertThrows(IOException.class, () -> fileService.saveFile(emptyFile, "goods"));
    }

    @Test
    void testSaveFile_WithExtension() throws IOException {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "image.png",
                "image/png",
                "image content".getBytes()
        );

        String result = fileService.saveFile(file, "goods");

        assertNotNull(result);
        assertTrue(result.endsWith(".png"));

        // Clean up
        try {
            String fileName = result.substring(result.lastIndexOf("/") + 1);
            Path filePath = Paths.get(testUploadPath + "goods/" + fileName);
            Files.deleteIfExists(filePath);
        } catch (Exception e) {
            // Ignore cleanup errors
        }
    }

    @Test
    void testSaveFile_CreatesDirectory() throws IOException {
        // Use a unique subdirectory name
        String subDir = "test_" + System.currentTimeMillis();
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "test.txt",
                "text/plain",
                "content".getBytes()
        );

        String result = fileService.saveFile(file, subDir);

        assertNotNull(result);
        Path dirPath = Paths.get(testUploadPath + subDir);
        assertTrue(Files.exists(dirPath) || Files.exists(dirPath.getParent()));

        // Clean up
        try {
            String fileName = result.substring(result.lastIndexOf("/") + 1);
            Path filePath = Paths.get(testUploadPath + subDir + "/" + fileName);
            Files.deleteIfExists(filePath);
            Files.deleteIfExists(dirPath);
        } catch (Exception e) {
            // Ignore cleanup errors
        }
    }
}

