/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Compass, Calendar, BookOpen } from "lucide-react";

interface NavigationProps {
  currentTab: 'home' | 'swords' | 'exhibitions' | 'sword-detail' | 'exhibition-detail';
  onTabChange: (tab: 'home' | 'swords' | 'exhibitions') => void;
}

export default function Navigation({ currentTab, onTabChange }: NavigationProps) {
  // Map detail sub-tabs to their parent tabs for highlight purposes
  const getActiveTab = () => {
    if (currentTab === 'sword-detail') return 'swords';
    if (currentTab === 'exhibition-detail') return 'exhibitions';
    return currentTab;
  };

  const activeTab = getActiveTab();

  const navItems = [
    {
      id: 'home' as const,
      label: 'トップ',
      icon: Compass,
    },
    {
      id: 'swords' as const,
      label: '刀剣名鑑',
      icon: BookOpen,
    },
    {
      id: 'exhibitions' as const,
      label: '展覧会',
      icon: Calendar,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 py-2.5 px-4 z-40 shadow-[0_-4px_24px_rgba(0,0,0,0.03)]">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {navItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center justify-center gap-1 py-1 px-4 rounded-2xl transition-all relative cursor-pointer ${
                isActive 
                  ? "text-shui font-bold scale-105" 
                  : "text-gray-400 hover:text-gray-600"
              }`}
            >
              <IconComponent 
                className={`w-5.5 h-5.5 transition-transform ${
                  isActive ? "stroke-[2.5px]" : "stroke-[2px]"
                }`} 
              />
              <span className="text-[10px] tracking-wider">
                {item.label}
              </span>
              
              {/* Highlight Dot Indicator */}
              {isActive && (
                <span className="absolute bottom-0 w-1 h-1 bg-shui rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
