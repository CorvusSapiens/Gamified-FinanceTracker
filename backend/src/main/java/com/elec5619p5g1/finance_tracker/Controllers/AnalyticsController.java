package com.elec5619p5g1.finance_tracker.Controllers;

import com.elec5619p5g1.finance_tracker.DTO.Analytics.WeeklyReportDTO;
import com.elec5619p5g1.finance_tracker.Services.AnalyticsService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("api/analytics")
public class AnalyticsController {
    @Autowired
    private AnalyticsService analyticsService;

    @GetMapping("/barchart/{ledgerId}")
    public WeeklyReportDTO getWeeklyReport(@PathVariable Long ledgerId) {
        return analyticsService.getWeeklyExpenseTrend(ledgerId);
    }
}
