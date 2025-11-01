package com.elec5619p5g1.finance_tracker.Utility;

import com.elec5619p5g1.finance_tracker.Entity.User;
import com.elec5619p5g1.finance_tracker.Enum.Role;
import com.elec5619p5g1.finance_tracker.Repository.UserRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.*;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.core.ValueOperations;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Collections;
import java.util.Iterator;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.argThat;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AdminAccountInitializerTest {

  @Mock private UserRepository userRepository;
  @Mock private PasswordEncoder passwordEncoder;
  @Mock private RedisTemplate<Object, Object> redisTemplate;
  @Mock private ValueOperations<Object, Object> valueOps;

  @InjectMocks
  private AdminAccountInitializer initializer;

  @Test
  void initializeAdminAccount_createsDefault_whenNoAdminExists() {
    // no admin in repo
    when(userRepository.findByRole(Role.ADMIN)).thenReturn(Collections::emptyIterator);
    when(passwordEncoder.encode(anyString())).thenReturn("ENCODED");
    when(redisTemplate.opsForValue()).thenReturn(valueOps);

    initializer.initializeAdminAccount();

    verify(userRepository, atLeastOnce()).save(argThat(u -> "admin".equals(u.getUsername())));
    verify(valueOps).set("admin:username", "admin");
    verify(valueOps).set(eq("admin:email"), any());
    verify(valueOps).set("admin:password", "admin");
  }

  @Test
void initializeAdminAccount_noCreate_whenAdminExists() {
  Iterator<User> it = mock(Iterator.class);
  when(it.hasNext()).thenReturn(true);
  when(userRepository.findByRole(Role.ADMIN)).thenReturn(() -> it);

  when(redisTemplate.opsForValue()).thenReturn(valueOps);
  when(valueOps.get(anyString())).thenReturn("admin");

  initializer.initializeAdminAccount();

  verify(userRepository, never()).save(any());          
  verify(valueOps, never()).set(any(), any());          
  verify(valueOps, atLeastOnce()).get(anyString());     
}

  @Test
  void rollAdminPassword_updatesPasswordIfAdminFound() {
    when(redisTemplate.opsForValue()).thenReturn(valueOps);
    when(valueOps.get("admin:username")).thenReturn("admin");

    User admin = new User();
    admin.setUsername("admin");
    when(userRepository.findByUsername("admin")).thenReturn(Optional.of(admin));
    when(passwordEncoder.encode(anyString())).thenReturn("ENC");

    initializer.rollAdminPassword();

    verify(passwordEncoder).encode("admin");
    verify(userRepository).save(admin);
  }

  @Test
  void rollAdminPassword_noop_ifNoAdmin() {
    when(redisTemplate.opsForValue()).thenReturn(valueOps);
    when(valueOps.get("admin:username")).thenReturn("admin");
    when(userRepository.findByUsername("admin")).thenReturn(Optional.empty());

    initializer.rollAdminPassword();

    verify(userRepository, never()).save(any());
  }
}