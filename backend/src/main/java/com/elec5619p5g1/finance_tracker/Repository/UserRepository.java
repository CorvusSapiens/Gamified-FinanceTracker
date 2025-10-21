package com.elec5619p5g1.finance_tracker.Repository;

import com.elec5619p5g1.finance_tracker.Entity.Theme;
import com.elec5619p5g1.finance_tracker.Entity.User;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UserRepository extends CrudRepository<User, Long> {
    Optional<User> findUserById(long id);
    Optional<User> findByUsername(String username);
    Optional<User> findByEmail(String email);
    boolean existsByUsername(String username);
    boolean existsByEmail(String email);
    Iterable<User> findAllByRole(com.elec5619p5g1.finance_tracker.Enum.Role role);
    Iterable<User> findByRole(com.elec5619p5g1.finance_tracker.Enum.Role role);

    @Query("""
        select u.selectedTheme 
        from User u 
        where u.id = :id
    """)
    Optional<Theme> findSelectedThemeByUserId(Long id);
    
}
