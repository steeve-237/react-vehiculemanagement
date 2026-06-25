// src/components/vehicles/VehicleTable.tsx
import React from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Eye } from 'lucide-react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { PermissionGuard } from '@/components/auth/PermissionGuard';
import type { Vehicle } from '@/api/types';

interface VehicleTableProps {
  vehicles: Vehicle[];
  onDelete?: (id: number) => void;
}

const statusColors: Record<string, string> = {
  available: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  rented: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  reserved: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  maintenance: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  sold: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
  unavailable: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

export const VehicleTable: React.FC<VehicleTableProps> = ({ vehicles, onDelete }) => {

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Véhicule</TableHead>
            <TableHead>Plaque</TableHead>
            <TableHead>Statut</TableHead>
            <TableHead>Prix/jour</TableHead>
            <TableHead>Kilométrage</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {vehicles.map((vehicle) => (
            <TableRow key={vehicle.id}>
              <TableCell className="font-medium">
                {vehicle.full_name || vehicle.model_name}
              </TableCell>
              <TableCell>{vehicle.license_plate}</TableCell>
              <TableCell>
                <Badge className={cn(statusColors[vehicle.status] || statusColors.unavailable)}>
                  {vehicle.status}
                </Badge>
              </TableCell>
              <TableCell>{vehicle.rental_price_per_day.toLocaleString()} FCFA</TableCell>
              <TableCell>{vehicle.mileage.toLocaleString()} km</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button variant="ghost" size="sm" asChild>
                    <Link to={`/vehicles/${vehicle.id}`}>
                      <Eye className="h-4 w-4" />
                    </Link>
                  </Button>
                  
                  {/* ✅ Modifier - Permission manage_vehicles */}
                  <PermissionGuard permission="manage_vehicles">
                    <Button variant="ghost" size="sm" asChild>
                      <Link to={`/vehicles/${vehicle.id}/edit`}>
                        <Edit className="h-4 w-4" />
                      </Link>
                    </Button>
                  </PermissionGuard>
                  
                  {/* ✅ Supprimer - Permission manage_vehicles */}
                  <PermissionGuard permission="manage_vehicles">
                    {onDelete && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => onDelete(vehicle.id)}
                        className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-950/20"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    )}
                  </PermissionGuard>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};