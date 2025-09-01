// FIX: Add missing React import to resolve errors with React.SVGProps and JSX.Element
import React from 'react';

export interface PortfolioItem {
  id: number;
  title: string;
  category: 'designs' | 'video' | 'animation' | 'printing';
  imageUrl: string;
}

export interface Service {
  icon: (props: React.SVGProps<SVGSVGElement>) => JSX.Element;
  title: string;
  description: string;
}

export type OfferCategory = 'designs' | 'video' | 'social' | 'printing' | 'package';

export interface Offer {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
    category: OfferCategory;
}