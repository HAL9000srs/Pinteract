import React from 'react';

export interface PinData {
  id: string;
  imageUrl: string;
  title: string;
  author: string;
  height: number;
}

export interface SidebarItem {
  label: string;
  icon: React.ReactNode;
  active?: boolean;
}