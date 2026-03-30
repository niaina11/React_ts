// src/components/layout/sidebar/sidebar-items.tsx

import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../../shared/utils';
import { LucideIcon, Loader2 } from 'lucide-react';

interface SidebarItemProps {
    icon: LucideIcon;
    label: string;
    isCollapsed: boolean;
    slug?: string;
    onClick?: () => void;
    disabled?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ 
    icon: Icon, 
    label, 
    isCollapsed, 
    slug, 
    onClick, 
    disabled 
}) => {
    if (onClick) {
        return (
            <button
                onClick={onClick}
                disabled={disabled}
                className={cn(
                    'group flex items-center w-full rounded px-4 py-2 text-sm transition',
                    'text-gray-700 hover:bg-gray-100 hover:text-indigo-600',
                    disabled && 'cursor-not-allowed opacity-70'
                )}
            >
                {disabled ? (
                    <Loader2 className="size-4 animate-spin flex-shrink-0 text-gray-400" />
                ) : (
                    <Icon
                        className={cn(
                            'size-4 flex-shrink-0 transition-colors',
                            'text-gray-400 group-hover:text-indigo-600'
                        )}
                    />
                )}
                <span
                    className={cn(
                        'ml-4 font-medium transition-opacity duration-200',
                        isCollapsed && 'hidden opacity-0'
                    )}
                >
                    {disabled ? 'Déconnexion...' : label}
                </span>
            </button>
        );
    }
    
    return (
        <NavLink
            to={slug || ''}
            className={({ isActive }) =>
                cn(
                    'group flex items-center w-full rounded px-4 py-2 text-sm transition',
                    isActive
                        ? 'bg-white text-gray-900'
                        : 'text-gray-700 hover:bg-gray-100 hover:text-indigo-600',
                )
            }
        >
            <Icon
                className={cn(
                    'size-4 flex-shrink-0 transition-colors',
                    'text-gray-400 group-hover:text-indigo-600'
                )}
            />
            <span
                className={cn(
                    'ml-4 font-medium transition-opacity duration-200',
                    isCollapsed && 'hidden opacity-0'
                )}
            >
                {label}
            </span>
        </NavLink>
    );
};

export default SidebarItem;