package com.elec5619p5g1.finance_tracker.seed;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import org.mockito.junit.jupiter.MockitoExtension;

@ExtendWith(MockitoExtension.class)
class SeedDataCommandRunnerTest {

    @Mock
    private SeedDataGenerator seedDataGenerator;

    @InjectMocks
    private SeedDataCommandRunner seedDataCommandRunner;

    @Test
    @org.junit.jupiter.api.Disabled("System.exit() terminates the VM, making this test unfeasible in unit tests")
    void testRun_WithSeedDataFlag() throws Exception {
        // This test is disabled because SeedDataCommandRunner.run() calls System.exit(0)
        // when --seed-data flag is present, which terminates the test VM.
        // To properly test this, you would need integration tests with a custom SecurityManager
        // or a refactored design that allows dependency injection of exit behavior.
    }

    @Test
    void testRun_WithoutSeedDataFlag() {
        seedDataCommandRunner.run("other", "args");

        verify(seedDataGenerator, never()).generateSeedData();
    }

    @Test
    void testRun_EmptyArgs() {
        seedDataCommandRunner.run();

        verify(seedDataGenerator, never()).generateSeedData();
    }
}

