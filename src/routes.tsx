// src/routes.tsx
import { createBrowserRouter, Navigate } from 'react-router-dom';
import { MainLayout } from '@/layouts/MainLayout';
import { LoginPage } from '@/pages/Login';
import { RegisterPage } from '@/pages/Register';
import { DashboardPage } from '@/pages/Dashboard';
import { VehiclesList, VehicleDetails, VehicleForm } from '@/pages/vehicles';
import { RentalsList, RentalDetails, RentalForm } from '@/pages/rentals';
import { SalesList, SaleDetails, SaleForm } from '@/pages/sales';
import { ServicesList, ServiceDetails, ServiceForm } from '@/pages/services';
import { UsersList, UserDetails, UserForm } from '@/pages/users';
import { BrandsList, BrandForm } from '@/pages/brands';
import { CategoriesList, CategoryForm } from '@/pages/categories';
import { NotificationsPage } from '@/pages/Notifications';
import { ProfilePage } from '@/pages/Profile';
import { SettingsPage } from '@/pages/Settings';
import { ClientRequests, AgentRequests, RequestDetails, RequestForm } from '@/pages/requests';
import { PermissionGuard } from '@/components/auth/PermissionGuard';
import { RealtimeProvider } from '@/providers/RealtimeProvider'; // ✅ IMPORT

// Composant 404
const NotFoundPage = () => (
  <div className="flex flex-col items-center justify-center h-[calc(100vh-200px)]">
    <div className="text-center">
      <h1 className="text-6xl font-bold text-gray-300 dark:text-gray-600">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mt-4">
        Page non trouvée
      </h2>
      <p className="text-gray-500 dark:text-gray-400 mt-2">
        La page que vous recherchez n'existe pas ou a été déplacée.
      </p>
      <a
        href="/dashboard"
        className="inline-block mt-6 px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
      >
        Retour au tableau de bord
      </a>
    </div>
  </div>
);

export const router = createBrowserRouter([
  // Routes publiques
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  
  // Routes protégées
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <DashboardPage /> },
      
      // ============================================
      // VÉHICULES - Tout le monde peut voir
      // ============================================
      {
        path: 'vehicles',
        children: [
          { index: true, element: <VehiclesList /> },
          { 
            path: 'new', 
            element: (
              <PermissionGuard permission="manage_vehicles" fallback={<Navigate to="/dashboard" replace />}>
                <VehicleForm />
              </PermissionGuard>
            )
          },
          { path: ':id', element: <VehicleDetails /> },
          { 
            path: ':id/edit', 
            element: (
              <PermissionGuard permission="manage_vehicles" fallback={<Navigate to="/dashboard" replace />}>
                <VehicleForm />
              </PermissionGuard>
            )
          },
        ],
      },
      
      // ============================================
      // LOCATIONS - Clients peuvent créer
      // ============================================
      {
        path: 'rentals',
        children: [
          { index: true, element: <RentalsList /> },
          { 
            path: 'new', 
            element: (
              <PermissionGuard permission="create_rentals" fallback={<Navigate to="/dashboard" replace />}>
                <RentalForm />
              </PermissionGuard>
            )
          },
          { path: ':id', element: <RentalDetails /> },
          { 
            path: ':id/edit', 
            element: (
              <PermissionGuard permission="manage_rentals" fallback={<Navigate to="/dashboard" replace />}>
                <RentalForm />
              </PermissionGuard>
            )
          },
        ],
      },
      
      // ============================================
      // VENTES - Agents et admin
      // ============================================
      {
        path: 'sales',
        children: [
          { index: true, element: <SalesList /> },
          { 
            path: 'new', 
            element: (
              <PermissionGuard permission="create_sales" fallback={<Navigate to="/dashboard" replace />}>
                <SaleForm />
              </PermissionGuard>
            )
          },
          { path: ':id', element: <SaleDetails /> },
          { 
            path: ':id/edit', 
            element: (
              <PermissionGuard permission="manage_sales" fallback={<Navigate to="/dashboard" replace />}>
                <SaleForm />
              </PermissionGuard>
            )
          },
        ],
      },
      
      // ============================================
      // SERVICES - Mécaniciens et admin
      // ============================================
      {
        path: 'services',
        children: [
          { index: true, element: <ServicesList /> },
          { 
            path: 'new', 
            element: (
              <PermissionGuard permission="manage_services" fallback={<Navigate to="/dashboard" replace />}>
                <ServiceForm />
              </PermissionGuard>
            )
          },
          { path: ':id', element: <ServiceDetails /> },
          { 
            path: ':id/edit', 
            element: (
              <PermissionGuard permission="manage_services" fallback={<Navigate to="/dashboard" replace />}>
                <ServiceForm />
              </PermissionGuard>
            )
          },
        ],
      },
      
      // ============================================
      // DEMANDES CLIENTS - NOUVEAU
      // ============================================
      {
        path: 'requests',
        children: [
          // ✅ Client - Mes demandes
          { 
            index: true, 
            element: (
              <PermissionGuard permission="view_requests" fallback={<Navigate to="/dashboard" replace />}>
                <ClientRequests />
              </PermissionGuard>
            )
          },
          // ✅ Client - Nouvelle demande
          { 
            path: 'new', 
            element: (
              <PermissionGuard permission="create_requests" fallback={<Navigate to="/dashboard" replace />}>
                <RequestForm />
              </PermissionGuard>
            )
          },
          // ✅ Détails d'une demande
          { 
            path: ':id', 
            element: (
              <PermissionGuard permission="view_requests" fallback={<Navigate to="/dashboard" replace />}>
                <RequestDetails />
              </PermissionGuard>
            )
          },
        ],
      },
      
      // ============================================
      // AGENT - Gestion des demandes
      // ============================================
      {
        path: 'agent',
        children: [
          {
            path: 'requests',
            element: (
              <PermissionGuard permission="manage_requests" fallback={<Navigate to="/dashboard" replace />}>
                <AgentRequests />
              </PermissionGuard>
            ),
          },
        ],
      },
      
      // ============================================
      // UTILISATEURS - Admin uniquement
      // ============================================
      {
        path: 'users',
        element: (
          <PermissionGuard permission="manage_users" fallback={<Navigate to="/dashboard" replace />}>
            <></>
          </PermissionGuard>
        ),
        children: [
          { index: true, element: <UsersList /> },
          { path: 'new', element: <UserForm /> },
          { path: ':id', element: <UserDetails /> },
          { path: ':id/edit', element: <UserForm /> },
        ],
      },
      
      // ============================================
      // MARQUES - Admin uniquement
      // ============================================
      {
        path: 'brands',
        element: (
          <PermissionGuard permission="manage_vehicles" fallback={<Navigate to="/dashboard" replace />}>
            <></>
          </PermissionGuard>
        ),
        children: [
          { index: true, element: <BrandsList /> },
          { path: 'new', element: <BrandForm /> },
          { path: ':id/edit', element: <BrandForm /> },
        ],
      },
      
      // ============================================
      // CATÉGORIES - Admin uniquement
      // ============================================
      {
        path: 'categories',
        element: (
          <PermissionGuard permission="manage_vehicles" fallback={<Navigate to="/dashboard" replace />}>
            <></>
          </PermissionGuard>
        ),
        children: [
          { index: true, element: <CategoriesList /> },
          { path: 'new', element: <CategoryForm /> },
          { path: ':id/edit', element: <CategoryForm /> },
        ],
      },
      
      // ============================================
      // AUTRES ROUTES
      // ============================================
      { path: 'notifications', element: <NotificationsPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'settings', element: <SettingsPage /> },
      
      // 404
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

export default router;