import React from 'react';
import { AdminDashboardOverview } from './AdminDashboardOverview';
import { LmsView } from '../../types/lmsTypes';

interface AdminDashboardProps {
  onNavigate?: (view: LmsView, courseId?: string) => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onNavigate = () => {} }) => {
  return <AdminDashboardOverview onNavigate={onNavigate} />;
};
