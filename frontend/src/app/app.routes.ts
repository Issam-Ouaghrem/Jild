import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent), title: 'Jild | Status' },
  { path: 'declaration', loadComponent: () => import('./features/declaration/declaration.component').then((m) => m.DeclarationComponent), title: 'Jild | Declaration' },
  { path: 'campaign', loadComponent: () => import('./features/campaign/campaign.component').then((m) => m.CampaignComponent), title: 'Jild | Campaign' },
  { path: 'collection', loadComponent: () => import('./features/collection/collection.component').then((m) => m.CollectionComponent), title: 'Jild | Collection' },
  { path: 'marketplace', loadComponent: () => import('./features/marketplace/marketplace.component').then((m) => m.MarketplaceComponent), title: 'Jild | Marketplace' },
  { path: 'tannery', loadComponent: () => import('./features/tannery/tannery.component').then((m) => m.TanneryComponent), title: 'Jild | Tannery' },
  { path: '**', redirectTo: '' },
];
