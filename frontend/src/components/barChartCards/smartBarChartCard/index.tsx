import React, { useMemo } from "react";
import EnhancedBarChartCard from "../enhancedBarChartCard";

type SmartBarChartCardProps = {
  color?: "white" | "grey";
  ledgerId?: number;
  startDate?: Date;
  endDate?: Date;
};

/**
 * Smart Bar Chart Card that automatically determines the best visualization
 * based on the date range:
 * - ≤ 7 days: Weekly view (daily breakdown)
 * - ≤ 31 days: Monthly view (daily breakdown within month)
 * - ≤ 1 year: Yearly view (monthly breakdown)
 * - > 1 year: Custom view (period-based breakdown)
 */
const SmartBarChartCard = ({ 
  color = "white", 
  ledgerId, 
  startDate, 
  endDate 
}: SmartBarChartCardProps) => {
  
  // Determine the optimal time dimension based on date range
  const timeDimension = useMemo(() => {
    if (!startDate || !endDate) return "week";
    
    const diffTime = endDate.getTime() - startDate.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    const diffYears = endDate.getFullYear() - startDate.getFullYear();
    
    if (diffDays <= 7) return "week";
    if (diffDays <= 31) return "month";
    if (diffYears < 1) return "year";
    return "custom";
  }, [startDate, endDate]);

  // Adjust date range for optimal data fetching
  const adjustedDateRange = useMemo(() => {
    if (!startDate || !endDate) return { startDate, endDate };
    
    let adjustedStart = new Date(startDate);
    let adjustedEnd = new Date(endDate);
    
    switch (timeDimension) {
      case "week":
        // Ensure we get a full week starting from Monday
        const dayOfWeek = startDate.getDay();
        const daysToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
        adjustedStart.setDate(startDate.getDate() + daysToMonday);
        adjustedEnd = new Date(adjustedStart);
        adjustedEnd.setDate(adjustedStart.getDate() + 6);
        break;
        
      case "month":
        // Ensure we get the full month
        adjustedStart = new Date(startDate.getFullYear(), startDate.getMonth(), 1);
        adjustedEnd = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 0);
        break;
        
      case "year":
        // Ensure we get the full year
        adjustedStart = new Date(startDate.getFullYear(), 0, 1);
        adjustedEnd = new Date(startDate.getFullYear(), 11, 31);
        break;
        
      case "custom":
        // Use the exact date range provided
        break;
    }
    
    return { 
      startDate: adjustedStart, 
      endDate: adjustedEnd 
    };
  }, [startDate, endDate, timeDimension]);

  return (
    <EnhancedBarChartCard
      color={color}
      ledgerId={ledgerId}
      startDate={adjustedDateRange.startDate}
      endDate={adjustedDateRange.endDate}
    />
  );
};

export default SmartBarChartCard;
