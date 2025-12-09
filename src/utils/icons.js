import * as LucideIcons from 'lucide-react';

// Icon mapping helper
export const getIcon = (iconName) => {
    const Icon = LucideIcons[iconName];
    return Icon || LucideIcons.Circle;
};
