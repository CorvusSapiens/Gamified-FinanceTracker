package com.elec5619p5g1.finance_tracker.Security;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;
import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.server.resource.authentication.JwtAuthenticationToken;

class SecurityUtilsTest {

    private SecurityContext securityContext;

    @BeforeEach
    void setUp() {
        securityContext = mock(SecurityContext.class);
        SecurityContextHolder.setContext(securityContext);
    }

    @Test
    void testGetCurrentUserId_Success() {
        Jwt jwt = mock(Jwt.class);
        when(jwt.getClaim("userId")).thenReturn(123L);

        JwtAuthenticationToken jwtAuth = mock(JwtAuthenticationToken.class);
        when(jwtAuth.getToken()).thenReturn(jwt);
        when(jwtAuth.isAuthenticated()).thenReturn(true);

        when(securityContext.getAuthentication()).thenReturn(jwtAuth);

        long userId = SecurityUtils.getCurrentUserId();
        assertEquals(123L, userId);
    }

    @Test
    void testGetCurrentUserId_NullAuthentication() {
        when(securityContext.getAuthentication()).thenReturn(null);

        assertThrows(RuntimeException.class, () -> SecurityUtils.getCurrentUserId());
    }

    @Test
    void testGetCurrentUserId_NoUserIdClaim() {
        Jwt jwt = mock(Jwt.class);
        when(jwt.getClaim("userId")).thenReturn(null);

        JwtAuthenticationToken jwtAuth = mock(JwtAuthenticationToken.class);
        when(jwtAuth.getToken()).thenReturn(jwt);

        when(securityContext.getAuthentication()).thenReturn(jwtAuth);

        assertThrows(RuntimeException.class, () -> SecurityUtils.getCurrentUserId());
    }

    @Test
    void testIsAuthenticated_True() {
        Jwt jwt = mock(Jwt.class);
        JwtAuthenticationToken jwtAuth = mock(JwtAuthenticationToken.class);
        when(jwtAuth.getToken()).thenReturn(jwt);
        when(jwtAuth.isAuthenticated()).thenReturn(true);

        when(securityContext.getAuthentication()).thenReturn(jwtAuth);

        assertTrue(SecurityUtils.isAuthenticated());
    }

    @Test
    void testIsAuthenticated_False_Anonymous() {
        AnonymousAuthenticationToken anonymousAuth = mock(AnonymousAuthenticationToken.class);
        when(securityContext.getAuthentication()).thenReturn(anonymousAuth);

        assertFalse(SecurityUtils.isAuthenticated());
    }

    @Test
    void testIsAuthenticated_False_Null() {
        when(securityContext.getAuthentication()).thenReturn(null);

        assertFalse(SecurityUtils.isAuthenticated());
    }
}

