import React from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles } from 'lucide-react';

interface AICoachProps {
  currentScreen?: string;
}

export const AICoach: React.FC<AICoachProps> = ({ currentScreen }) => {
  // Explicitly suppress floating launcher across screens including 'brand-reveal'
  const hiddenScreens = [
    'brand-reveal',
    'splash',
    'auth',
    'mock-test',
    'smart-library',
    'book-reader',
    'plan-preview',
    'profile',
    'subject',
    'topic',
  ];
  if (!currentScreen || hiddenScreens.includes(currentScreen) || true) {
    return null;
  }
  return null;
};

