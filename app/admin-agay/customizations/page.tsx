'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { AlertCircle, Eye } from 'lucide-react';

interface CustomizationRequest {
  _id: string;
  requestNumber: string;
  user: {
    firstName: string;
    lastName: string;
    email: string;
  };
  status: string;
  estimatedPrice: number;
  createdAt: string;
  adminResponse?: {
    message: string;
    finalPrice: number;
    estimatedDelivery: string;
  };
}

const CUSTOMIZATION_STATUSES = [
  'pending',
  'reviewing',
  'quoted',
  'approved',
  'in_production',
  'completed',
];

export default function CustomizationsPage() {
  const [customizations, setCustomizations] = useState<CustomizationRequest[]>(
    [],
  );
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [statusFilter, setStatusFilter] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedCustomization, setSelectedCustomization] =
    useState<CustomizationRequest | null>(null);
  const [formData, setFormData] = useState({
    status: '',
    estimatedPrice: '',
    estimatedDelivery: '',
    message: '',
  });

  const fetchCustomizations = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...(statusFilter && { status: statusFilter }),
      });
      const res = await fetch(`/api/admin/customizations?${params}`);
      if (!res.ok) throw new Error('Failed to fetch customizations');
      const data = await res.json();
      setCustomizations(data.requests);
      setTotal(data.pagination.total);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load customizations',
      );
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomizations();
  }, [page, statusFilter]);

  const handleEdit = (customization: CustomizationRequest) => {
    setSelectedCustomization(customization);
    setFormData({
      status: customization.status,
      estimatedPrice: customization.estimatedPrice.toString(),
      estimatedDelivery: customization.adminResponse?.estimatedDelivery || '',
      message: customization.adminResponse?.message || '',
    });
    setIsOpen(true);
  };

  const handleSave = async () => {
    if (!selectedCustomization) return;

    try {
      const res = await fetch(
        `/api/admin/customizations/${selectedCustomization._id}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            status: formData.status,
            estimatedPrice: parseFloat(formData.estimatedPrice),
            estimatedDelivery: formData.estimatedDelivery,
            adminNotes: formData.message,
          }),
        },
      );

      if (!res.ok) throw new Error('Failed to update customization');

      setIsOpen(false);
      setSelectedCustomization(null);
      fetchCustomizations();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to update customization',
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          Customizations Management
        </h1>
        <p className="mt-2 text-slate-400">
          Total customization requests: {total}
        </p>
      </div>

      {error && (
        <Alert variant="destructive" className="border-red-600 bg-red-950">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {/* Filters */}
      <div className="flex gap-4">
        <Select
          value={statusFilter}
          onValueChange={(v) => {
            setStatusFilter(v);
            setPage(1);
          }}
        >
          <SelectTrigger className="w-40 border-slate-600 bg-slate-700 text-white">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent className="border-slate-600 bg-slate-700">
            <SelectItem value="">All Status</SelectItem>
            {CUSTOMIZATION_STATUSES.map((s) => (
              <SelectItem key={s} value={s} className="capitalize">
                {s.replace('_', ' ')}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={limit.toString()}
          onValueChange={(v) => setLimit(parseInt(v))}
        >
          <SelectTrigger className="w-24 border-slate-600 bg-slate-700 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="border-slate-600 bg-slate-700">
            <SelectItem value="10">10</SelectItem>
            <SelectItem value="20">20</SelectItem>
            <SelectItem value="50">50</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card className="border-slate-700 bg-slate-800">
        <CardContent className="p-0">
          {isLoading ? (
            <div className="space-y-2 p-6">
              {[...Array(5)].map((_, i) => (
                <Skeleton key={i} className="h-12 w-full" />
              ))}
            </div>
          ) : customizations.length === 0 ? (
            <div className="p-6 text-center text-slate-400">
              No customization requests found
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700">
                    <TableHead className="text-slate-300">Number</TableHead>
                    <TableHead className="text-slate-300">Customer</TableHead>
                    <TableHead className="text-slate-300">Email</TableHead>
                    <TableHead className="text-slate-300">Est. Price</TableHead>
                    <TableHead className="text-slate-300">Status</TableHead>
                    <TableHead className="text-slate-300">Created</TableHead>
                    <TableHead className="text-right text-slate-300">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {customizations.map((custom) => (
                    <TableRow key={custom._id} className="border-slate-700">
                      <TableCell className="font-medium text-white">
                        {custom.requestNumber}
                      </TableCell>
                      <TableCell className="text-white">
                        {custom.user.firstName} {custom.user.lastName}
                      </TableCell>
                      <TableCell className="text-slate-300">
                        {custom.user.email}
                      </TableCell>
                      <TableCell className="text-white">
                        ${custom.estimatedPrice.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <span
                          className={`inline-block rounded-md px-2 py-1 text-xs font-medium capitalize ${
                            custom.status === 'completed'
                              ? 'bg-green-900 text-green-200'
                              : custom.status === 'approved'
                                ? 'bg-blue-900 text-blue-200'
                                : custom.status === 'in_production'
                                  ? 'bg-purple-900 text-purple-200'
                                  : custom.status === 'quoted'
                                    ? 'bg-cyan-900 text-cyan-200'
                                    : 'bg-amber-900 text-amber-200'
                          }`}
                        >
                          {custom.status.replace('_', ' ')}
                        </span>
                      </TableCell>
                      <TableCell className="text-slate-400 text-sm">
                        {new Date(custom.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <Dialog
                          open={
                            isOpen && selectedCustomization?._id === custom._id
                          }
                          onOpenChange={setIsOpen}
                        >
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEdit(custom)}
                              className="text-blue-400 hover:bg-slate-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="border-slate-700 bg-slate-800 max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="text-white">
                                Customization #{custom.requestNumber}
                              </DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4 max-h-96 overflow-y-auto">
                              <div>
                                <Label className="text-slate-200">Status</Label>
                                <Select
                                  value={formData.status}
                                  onValueChange={(value) =>
                                    setFormData({ ...formData, status: value })
                                  }
                                >
                                  <SelectTrigger className="border-slate-600 bg-slate-700 text-white">
                                    <SelectValue />
                                  </SelectTrigger>
                                  <SelectContent className="border-slate-600 bg-slate-700">
                                    {CUSTOMIZATION_STATUSES.map((s) => (
                                      <SelectItem
                                        key={s}
                                        value={s}
                                        className="capitalize"
                                      >
                                        {s.replace('_', ' ')}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="grid grid-cols-2 gap-4">
                                <div>
                                  <Label className="text-slate-200">
                                    Final Price
                                  </Label>
                                  <Input
                                    type="number"
                                    placeholder="Enter final price"
                                    value={formData.estimatedPrice}
                                    onChange={(e) =>
                                      setFormData({
                                        ...formData,
                                        estimatedPrice: e.target.value,
                                      })
                                    }
                                    className="border-slate-600 bg-slate-700 text-white"
                                  />
                                </div>
                                <div>
                                  <Label className="text-slate-200">
                                    Est. Delivery
                                  </Label>
                                  <Input
                                    type="date"
                                    value={formData.estimatedDelivery}
                                    onChange={(e) =>
                                      setFormData({
                                        ...formData,
                                        estimatedDelivery: e.target.value,
                                      })
                                    }
                                    className="border-slate-600 bg-slate-700 text-white"
                                  />
                                </div>
                              </div>
                              <div>
                                <Label className="text-slate-200">
                                  Response Message
                                </Label>
                                <Textarea
                                  placeholder="Add your response to the customer..."
                                  value={formData.message}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      message: e.target.value,
                                    })
                                  }
                                  className="border-slate-600 bg-slate-700 text-white min-h-24"
                                />
                              </div>
                              <Button
                                onClick={handleSave}
                                className="w-full bg-blue-600 hover:bg-blue-700"
                              >
                                Update Customization
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Pagination */}
      {total > limit && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-400">
            Showing {(page - 1) * limit + 1} to {Math.min(page * limit, total)}{' '}
            of {total}
          </p>
          <div className="flex gap-2">
            <Button
              onClick={() => setPage(Math.max(1, page - 1))}
              disabled={page === 1}
              variant="outline"
              className="border-slate-600 text-white hover:bg-slate-700"
            >
              Previous
            </Button>
            <Button
              onClick={() => setPage(page + 1)}
              disabled={page * limit >= total}
              variant="outline"
              className="border-slate-600 text-white hover:bg-slate-700"
            >
              Next
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
