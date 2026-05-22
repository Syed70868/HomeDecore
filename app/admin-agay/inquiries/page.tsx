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

interface Inquiry {
  _id: string;
  inquiryNumber: string;
  user: {
    firstName: string;
    lastName: string;
    email: string;
  };
  status: string;
  subtotal: number;
  createdAt: string;
  adminNotes?: string;
  quotedPrice?: number;
}

const INQUIRY_STATUSES = [
  'pending',
  'contacted',
  'quoted',
  'confirmed',
  'completed',
  'cancelled',
];

export default function InquiriesPage() {
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const [total, setTotal] = useState(0);
  const [statusFilter, setStatusFilter] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedInquiry, setSelectedInquiry] = useState<Inquiry | null>(null);
  const [formData, setFormData] = useState({
    status: '',
    adminNotes: '',
    quotedPrice: '',
  });

  const fetchInquiries = async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        ...(statusFilter && { status: statusFilter }),
      });
      const res = await fetch(`/api/admin/inquiries?${params}`);
      if (!res.ok) throw new Error('Failed to fetch inquiries');
      const data = await res.json();
      setInquiries(data.inquiries);
      setTotal(data.pagination.total);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load inquiries');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchInquiries();
  }, [page, statusFilter]);

  const handleEdit = (inquiry: Inquiry) => {
    setSelectedInquiry(inquiry);
    setFormData({
      status: inquiry.status,
      adminNotes: inquiry.adminNotes || '',
      quotedPrice: inquiry.quotedPrice?.toString() || '',
    });
    setIsOpen(true);
  };

  const handleSave = async () => {
    if (!selectedInquiry) return;

    try {
      const res = await fetch(`/api/admin/inquiries/${selectedInquiry._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          status: formData.status,
          adminNotes: formData.adminNotes,
          quotedPrice: formData.quotedPrice
            ? parseFloat(formData.quotedPrice)
            : undefined,
        }),
      });

      if (!res.ok) throw new Error('Failed to update inquiry');

      setIsOpen(false);
      setSelectedInquiry(null);
      fetchInquiries();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update inquiry');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">Inquiries Management</h1>
        <p className="mt-2 text-slate-400">Total inquiries: {total}</p>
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
            {INQUIRY_STATUSES.map((s) => (
              <SelectItem key={s} value={s} className="capitalize">
                {s}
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
          ) : inquiries.length === 0 ? (
            <div className="p-6 text-center text-slate-400">
              No inquiries found
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow className="border-slate-700">
                    <TableHead className="text-slate-300">Number</TableHead>
                    <TableHead className="text-slate-300">Customer</TableHead>
                    <TableHead className="text-slate-300">Email</TableHead>
                    <TableHead className="text-slate-300">Subtotal</TableHead>
                    <TableHead className="text-slate-300">Status</TableHead>
                    <TableHead className="text-slate-300">Created</TableHead>
                    <TableHead className="text-right text-slate-300">
                      Actions
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {inquiries.map((inquiry) => (
                    <TableRow key={inquiry._id} className="border-slate-700">
                      <TableCell className="font-medium text-white">
                        {inquiry.inquiryNumber}
                      </TableCell>
                      <TableCell className="text-white">
                        {inquiry.user.firstName} {inquiry.user.lastName}
                      </TableCell>
                      <TableCell className="text-slate-300">
                        {inquiry.user.email}
                      </TableCell>
                      <TableCell className="text-white">
                        ${inquiry.subtotal.toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <span
                          className={`inline-block rounded-md px-2 py-1 text-xs font-medium capitalize ${
                            inquiry.status === 'completed'
                              ? 'bg-green-900 text-green-200'
                              : inquiry.status === 'cancelled'
                                ? 'bg-red-900 text-red-200'
                                : inquiry.status === 'confirmed'
                                  ? 'bg-blue-900 text-blue-200'
                                  : 'bg-amber-900 text-amber-200'
                          }`}
                        >
                          {inquiry.status}
                        </span>
                      </TableCell>
                      <TableCell className="text-slate-400 text-sm">
                        {new Date(inquiry.createdAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <Dialog
                          open={isOpen && selectedInquiry?._id === inquiry._id}
                          onOpenChange={setIsOpen}
                        >
                          <DialogTrigger asChild>
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleEdit(inquiry)}
                              className="text-blue-400 hover:bg-slate-700"
                            >
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="border-slate-700 bg-slate-800 max-w-2xl">
                            <DialogHeader>
                              <DialogTitle className="text-white">
                                Inquiry #{inquiry.inquiryNumber}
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
                                    {INQUIRY_STATUSES.map((s) => (
                                      <SelectItem
                                        key={s}
                                        value={s}
                                        className="capitalize"
                                      >
                                        {s}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              </div>
                              <div>
                                <Label className="text-slate-200">
                                  Quoted Price
                                </Label>
                                <Input
                                  type="number"
                                  placeholder="Enter quoted price"
                                  value={formData.quotedPrice}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      quotedPrice: e.target.value,
                                    })
                                  }
                                  className="border-slate-600 bg-slate-700 text-white"
                                />
                              </div>
                              <div>
                                <Label className="text-slate-200">
                                  Admin Notes
                                </Label>
                                <Textarea
                                  placeholder="Add notes about this inquiry..."
                                  value={formData.adminNotes}
                                  onChange={(e) =>
                                    setFormData({
                                      ...formData,
                                      adminNotes: e.target.value,
                                    })
                                  }
                                  className="border-slate-600 bg-slate-700 text-white min-h-24"
                                />
                              </div>
                              <Button
                                onClick={handleSave}
                                className="w-full bg-blue-600 hover:bg-blue-700"
                              >
                                Update Inquiry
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
