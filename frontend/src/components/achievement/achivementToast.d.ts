interface Achievement {
    name: string;
    description?: string;
}
declare function showAchievementToast(achievement: Achievement): void;
export default showAchievementToast;
