package com.elec5619p5g1.finance_tracker.Security;

import java.time.Instant;
import java.util.HashMap;
import java.util.Map;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import static org.mockito.ArgumentMatchers.any;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.test.util.ReflectionTestUtils;

import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.Role;

@ExtendWith(MockitoExtension.class)
class JwtUtilTest {

    @Mock
    private JwtEncoder jwtEncoder;

    @Mock
    private JwtDecoder jwtDecoder;

    @InjectMocks
    private JwtUtil jwtUtil;

    private User user;

    @BeforeEach
    void setUp() {
        user = new User();
        user.setId(1L);
        user.setUsername("testuser");
        user.setRole(Role.USER);

        ReflectionTestUtils.setField(jwtUtil, "jwtExpiration", 3600000L);
    }

    @Test
    void testGenerateToken() {
        Jwt jwt = mock(Jwt.class);
        when(jwt.getTokenValue()).thenReturn("test-token");
        when(jwtEncoder.encode(any(JwtEncoderParameters.class))).thenReturn(jwt);

        String token = jwtUtil.generateToken(user);

        assertNotNull(token);
        assertEquals("test-token", token);
        verify(jwtEncoder).encode(any(JwtEncoderParameters.class));
    }

    @Test
    void testGenerateTokenWithClaims() {
        Jwt jwt = mock(Jwt.class);
        when(jwt.getTokenValue()).thenReturn("test-token-with-claims");
        when(jwtEncoder.encode(any(JwtEncoderParameters.class))).thenReturn(jwt);

        Map<String, Object> additionalClaims = new HashMap<>();
        additionalClaims.put("extra", "claim");

        String token = jwtUtil.generateTokenWithClaims(user, additionalClaims);

        assertNotNull(token);
        verify(jwtEncoder).encode(any(JwtEncoderParameters.class));
    }

    @Test
    void testGenerateRefreshToken() {
        Jwt jwt = mock(Jwt.class);
        when(jwt.getTokenValue()).thenReturn("refresh-token");
        when(jwtEncoder.encode(any(JwtEncoderParameters.class))).thenReturn(jwt);

        String token = jwtUtil.generateRefreshToken(user);

        assertNotNull(token);
        verify(jwtEncoder).encode(any(JwtEncoderParameters.class));
    }

    @Test
    void testValidateAndParseToken() {
        Jwt mockJwt = mock(Jwt.class);
        when(jwtDecoder.decode("valid-token")).thenReturn(mockJwt);

        Jwt result = jwtUtil.validateAndParseToken("valid-token");

        assertNotNull(result);
        verify(jwtDecoder).decode("valid-token");
    }

    @Test
    void testExtractUsername() {
        Jwt mockJwt = mock(Jwt.class);
        when(mockJwt.getSubject()).thenReturn("testuser");
        when(jwtDecoder.decode("token")).thenReturn(mockJwt);

        String username = jwtUtil.extractUsername("token");

        assertEquals("testuser", username);
    }

    @Test
    void testExtractUserId() {
        Jwt mockJwt = mock(Jwt.class);
        when(mockJwt.getClaim("userId")).thenReturn(1L);
        when(jwtDecoder.decode("token")).thenReturn(mockJwt);

        Long userId = jwtUtil.extractUserId("token");

        assertEquals(1L, userId);
    }

    @Test
    void testExtractRole() {
        Jwt mockJwt = mock(Jwt.class);
        when(mockJwt.getClaim("role")).thenReturn("USER");
        when(jwtDecoder.decode("token")).thenReturn(mockJwt);

        String role = jwtUtil.extractRole("token");

        assertEquals("USER", role);
    }

    @Test
    void testIsTokenValid_Valid() {
        Jwt mockJwt = mock(Jwt.class);
        when(mockJwt.getExpiresAt()).thenReturn(Instant.now().plusSeconds(3600));
        when(jwtDecoder.decode("token")).thenReturn(mockJwt);

        boolean isValid = jwtUtil.isTokenValid("token");

        assertTrue(isValid);
    }

    @Test
    void testIsTokenValid_Expired() {
        Jwt expiredJwt = mock(Jwt.class);
        when(expiredJwt.getExpiresAt()).thenReturn(Instant.now().minusSeconds(3600));
        when(jwtDecoder.decode("expired-token")).thenReturn(expiredJwt);

        boolean isValid = jwtUtil.isTokenValid("expired-token");

        assertFalse(isValid);
    }

    @Test
    void testIsTokenValid_InvalidToken() {
        org.springframework.security.oauth2.jwt.JwtException jwtException = 
            new org.springframework.security.oauth2.jwt.JwtException("Invalid token");
        when(jwtDecoder.decode("invalid-token")).thenThrow(jwtException);

        boolean isValid = jwtUtil.isTokenValid("invalid-token");

        assertFalse(isValid);
    }
}

