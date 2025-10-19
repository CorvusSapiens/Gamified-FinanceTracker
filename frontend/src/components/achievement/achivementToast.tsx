"use client"

import { toaster } from "@/components/ui/toaster"

interface Achievement {
    name: string;
    description?: string;
}

function showAchievementToast(achievement: Achievement): void {
    toaster.create({
        title: achievement.name,
        description: achievement.description,
        duration: 5000,
    });
}

export default showAchievementToast;
