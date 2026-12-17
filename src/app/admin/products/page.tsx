'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import {
  Package,
  Plus,
  Search,
  Edit2,
  Trash2,
  Loader2,
  X,
  AlertTriangle,
  RefreshCw,
  Filter,
  Upload,
  Star,
} from 'lucide-react';
import { APPROVED_CATEGORIES } from '@/lib/brand';
import { uploadAdminImage } from '@/lib/uploadClient';
import { useAdminHeader } from '@/context/AdminHeaderContext';
import { DataTable, Column } from '@/components/admin/DataTable';

interface ProductFormState {
  name: string;
  category: string;
  shortDescription: string;
  description: string;
  images: string[];
  stockStatus: string;
  stockQuantity: number;
  priceEstimate: string;
  specMaterial: string;
  specSize: string;
  specStandards: string;
}

export default function AdminProductsPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState('All');
  const [search, setSearch] = useState('');

  // Modal State for Add / Edit
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [customImageUrl, setCustomImageUrl] = useState('');
  const [formError, setFormError] = useState('');
  const [existingSpecs, setExistingSpecs] = useState<Record<string, string>>({});

  const { setTitle, setControls, setActions } = useAdminHeader();

  const [formData, setFormData] = useState<ProductFormState>({
    name: '',
    category: '',
    shortDescription: '',
    description: '',
    images: [],
    stockStatus: 'In Stock',
    stockQuantity: 10,
    priceEstimate: '',
    specMaterial: '',
    specSize: '',
    specStandards: '',
  });

  async function fetchProducts() {
    setLoading(true);
    try {
      const res = await fetch('/api/products?limit=500', { cache: 'no-store' });
      const data = await res.json();
      if (data.success && Array.isArray(data.products)) {
        setProducts(data.products);
      }
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  }

  async function fetchCategoriesList() {
    try {
      const res = await fetch('/api/categories', { cache: 'no-store' });
      const data = await res.json();
      if (data.success && Array.isArray(data.categories) && data.categories.length > 0) {
        const catNames = Array.from(
          new Set<string>(data.categories.map((c: any) => String(c.name || '').trim()).filter(Boolean))
        );
        setCategories(catNames);
      } else {
        setCategories([...APPROVED_CATEGORIES]);
      }
    } catch (err) {
      console.error('Error fetching categories:', err);
      setCategories([...APPROVED_CATEGORIES]);
    }
  }

  useEffect(() => {
    fetchProducts();
    fetchCategoriesList();
  }, []);

  useEffect(() => {
    setTitle('Products Management');

    setControls(
      <div className="flex items-center space-x-2 w-full">
        <div className="flex items-center space-x-1.5 bg-slate-50 border border-slate-200 rounded-xl px-2.5 py-1 shrink-0">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="bg-transparent text-xs font-bold text-slate-800 focus:outline-none cursor-pointer pr-1"
          >
            <option value="All">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="relative flex-1 min-w-[160px] max-w-sm">
          <Search className="absolute left-3 top-2 w-3.5 h-3.5 text-slate-400 pointer-events-none" />
          <input
            type="text"
            placeholder="Search products by name, specs..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-8 pr-3 py-1 bg-slate-50 hover:bg-white focus:bg-white border border-slate-200 rounded-xl text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-blue-600 transition-colors"
          />
        </div>
      </div>
    );

    setActions(
      <div className="flex items-center space-x-2">
        <button
          onClick={handleOpenAdd}
          className="flex items-center space-x-1.5 px-2.5 sm:px-3.5 py-2 bg-[#0066FF] hover:bg-[#0052CC] text-white text-xs font-bold rounded-lg shadow-xs transition-colors cursor-pointer whitespace-nowrap"
        >
          <Plus className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">Add New Product</span>
          <span className="sm:hidden">Add</span>
        </button>

        <button
          onClick={fetchProducts}
          disabled={loading}
          className="p-2 text-slate-600 hover:text-slate-900 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors shadow-2xs cursor-pointer"
          title="Refresh Products"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin text-[#0066FF]' : ''}`} />
        </button>
      </div>
    );

    return () => {
      setControls(null);
      setActions(null);
    };
  }, [categories, filterCategory, search, loading]);

  const handleOpenAdd = () => {
    setEditingId(null);
    setFormError('');
    setCustomImageUrl('');
    setExistingSpecs({});
    setFormData({
      name: '',
      category: categories[0] || APPROVED_CATEGORIES[0] || '',
      shortDescription: '',
      description: '',
      images: [],
      stockStatus: 'In Stock',
      stockQuantity: 10,
      priceEstimate: '',
      specMaterial: '',
      specSize: '',
      specStandards: '',
    });
    setIsModalOpen(true);
  };

  const handleOpenEdit = (p: any) => {
    setEditingId(p._id || p.slug);
    setFormError('');
    setCustomImageUrl('');
    const specs: Record<string, string> =
      p.specifications && typeof p.specifications === 'object' ? { ...p.specifications } : {};
    setExistingSpecs(specs);
    setFormData({
      name: p.name || '',
      category: p.category || categories[0] || '',
      shortDescription: p.shortDescription || '',
      description: p.description || '',
      images: Array.isArray(p.images) ? p.images.filter(Boolean) : [],
      stockStatus: p.stockStatus || 'In Stock',
      stockQuantity: p.stockQuantity ?? 10,
      priceEstimate: p.priceEstimate || '',
      specMaterial: specs.Material || '',
      specSize: specs.Dimensions || specs['Size Range'] || specs.Size || '',
      specStandards: specs.Standards || '',
    });
    setIsModalOpen(true);
  };

  const handleRemoveImage = (indexToRemove: number) => {
    setFormData((prev) => ({
      ...prev,
      images: prev.images.filter((_, idx) => idx !== indexToRemove),
    }));
  };

  const handleSetCoverImage = (indexToPromote: number) => {
    if (indexToPromote <= 0 || indexToPromote >= formData.images.length) return;
    setFormData((prev) => {
      const next = [...prev.images];
      const [picked] = next.splice(indexToPromote, 1);
      return { ...prev, images: [picked, ...next] };
    });
  };

  const handleAddImageUrl = () => {
    const trimmed = customImageUrl.trim();
    if (!trimmed) return;
    if (formData.images.includes(trimmed)) {
      setCustomImageUrl('');
      return;
    }
    setFormData((prev) => ({
      ...prev,
      images: [...prev.images, trimmed],
    }));
    setCustomImageUrl('');
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    setSubmitting(true);
    try {
      const res = await fetch(`/api/products/${deleteId}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        setProducts((prev) => prev.filter((p) => p._id !== deleteId && p.slug !== deleteId));
        setDeleteId(null);
      }
    } catch (err) {
      console.error('Delete error:', err);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setFormError('');

    const mergedSpecs: Record<string, string> = { ...existingSpecs };
    if (formData.specMaterial.trim()) mergedSpecs.Material = formData.specMaterial.trim();
    else delete mergedSpecs.Material;

    if (formData.specSize.trim()) {
      mergedSpecs.Dimensions = formData.specSize.trim();
      delete mergedSpecs['Size Range'];
      delete mergedSpecs.Size;
    } else {
      delete mergedSpecs.Dimensions;
      delete mergedSpecs['Size Range'];
      delete mergedSpecs.Size;
    }

    if (formData.specStandards.trim()) mergedSpecs.Standards = formData.specStandards.trim();
    else delete mergedSpecs.Standards;

    const payload = {
      name: formData.name.trim(),
      category: formData.category,
      shortDescription: formData.shortDescription.trim(),
      description: (formData.description || formData.shortDescription).trim(),
      images: formData.images.filter(Boolean),
      stockStatus: formData.stockStatus,
      stockQuantity: Number(formData.stockQuantity),
      priceEstimate: formData.priceEstimate.trim(),
      specifications: mergedSpecs,
    };

    try {
      if (editingId) {
        const res = await fetch(`/api/products/${editingId}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          await fetchProducts();
          setIsModalOpen(false);
        } else {
          setFormError(data.error || 'Failed to update product.');
        }
      } else {
        const res = await fetch('/api/products', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        const data = await res.json();
        if (data.success) {
          await fetchProducts();
          setIsModalOpen(false);
        } else {
          setFormError(data.error || 'Failed to save product.');
        }
      }
    } catch (err: any) {
      setFormError(err?.message || 'Unable to save product.');
    } finally {
      setSubmitting(false);
    }
  };

  const categoryOptions = Array.from(
    new Set([
      ...categories,
      ...(formData.category ? [formData.category] : []),
    ])
  );

  const filteredProducts = products.filter((p) => {
    const matchCat = filterCategory === 'All' || p.category === filterCategory;
    const matchSearch =
      !search ||
      (p.name || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.category || '').toLowerCase().includes(search.toLowerCase()) ||
      (p.shortDescription && p.shortDescription.toLowerCase().includes(search.toLowerCase())) ||
      (p.priceEstimate && p.priceEstimate.toLowerCase().includes(search.toLowerCase()));
    return matchCat && matchSearch;
  });

  const columns: Column<any>[] = [
    {
      key: 'name',
      header: 'Product',
      sortable: true,
      render: (prod) => {
        const img = prod.images?.[0] || '';
        return (
          <div className="flex items-center space-x-3">
            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center">
              {img ? (
                <Image src={img} alt={prod.name} fill className="object-cover" />
              ) : (
                <Package className="w-5 h-5 text-slate-400" />
              )}
            </div>
            <div>
              <p className="font-bold text-slate-900 text-sm">{prod.name}</p>
              <p className="text-[11px] text-slate-400 line-clamp-1 max-w-xs">
                {prod.shortDescription}
              </p>
            </div>
          </div>
        );
      },
    },
    {
      key: 'category',
      header: 'Category',
      sortable: true,
      render: (prod) => (
        <span className="font-medium text-slate-700 bg-slate-100 px-2.5 py-1 rounded-lg text-xs">
          {prod.category}
        </span>
      ),
    },
    {
      key: 'stockStatus',
      header: 'Stock Status',
      sortable: true,
      render: (prod) => {
        const isLow = prod.stockStatus === 'Low Stock';
        const isOut = prod.stockStatus === 'Out of Stock';
        return (
          <span
            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full inline-flex items-center space-x-1 ${
              isOut
                ? 'bg-slate-100 text-slate-700'
                : isLow
                ? 'bg-red-100 text-red-800'
                : 'bg-emerald-100 text-emerald-800'
            }`}
          >
            <span>{prod.stockStatus || 'In Stock'}</span>
            <span className="opacity-80">({prod.stockQuantity ?? 10})</span>
          </span>
        );
      },
    },
    {
      key: 'priceEstimate',
      header: 'Est. Price',
      sortable: true,
      render: (prod) => (
        <span className="font-bold text-slate-800 text-xs">
          {prod.priceEstimate || 'On Request'}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'center',
      render: (prod) => (
        <div className="flex items-center justify-center space-x-2">
          <button
            onClick={() => handleOpenEdit(prod)}
            className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
            title="Edit Product"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteId(prod._id || prod.slug)}
            className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete Product"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="h-full flex flex-col min-h-0">
      <DataTable
        columns={columns}
        data={filteredProducts}
        loading={loading}
        hideToolbar={true}
        pageSize={9}
        emptyTitle="No products match your criteria"
        emptySubtitle="Try selecting another category or clearing your search."
        renderCard={(prod) => {
          const img = prod.images?.[0] || '';
          const isLow = prod.stockStatus === 'Low Stock';
          const isOut = prod.stockStatus === 'Out of Stock';

          return (
            <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs hover:shadow-md hover:border-blue-200 transition-all flex flex-col justify-between space-y-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center space-x-3 min-w-0">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center">
                    {img ? (
                      <Image src={img} alt={prod.name} fill className="object-cover" />
                    ) : (
                      <Package className="w-5 h-5 text-slate-400" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-bold text-slate-900 text-sm leading-snug line-clamp-1">
                      {prod.name}
                    </h4>
                    <span className="inline-block mt-1 font-semibold text-slate-700 bg-slate-100 px-2 py-0.5 rounded-md text-[11px]">
                      {prod.category}
                    </span>
                  </div>
                </div>

                <span
                  className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                    isOut
                      ? 'bg-slate-100 text-slate-700'
                      : isLow
                      ? 'bg-red-100 text-red-800'
                      : 'bg-emerald-100 text-emerald-800'
                  }`}
                >
                  {prod.stockStatus || 'In Stock'} ({prod.stockQuantity ?? 10})
                </span>
              </div>

              {prod.shortDescription && (
                <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                  {prod.shortDescription}
                </p>
              )}

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    Est. Price
                  </span>
                  <span className="font-bold text-slate-900 text-xs">
                    {prod.priceEstimate || 'On Request'}
                  </span>
                </div>

                <div className="flex items-center space-x-1.5">
                  <button
                    onClick={() => handleOpenEdit(prod)}
                    className="px-2.5 py-1.5 text-xs font-bold text-[#0052CC] bg-blue-50 hover:bg-blue-100 rounded-lg inline-flex items-center gap-1 transition-colors cursor-pointer"
                    title="Edit Product"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => setDeleteId(prod._id || prod.slug)}
                    className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                    title="Delete Product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        }}
      />

      {/* Product Add / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]">
            <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold">
                  {editingId ? 'Edit Product' : 'Add New Product'}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Update product information, uploaded images, inventory stock, and technical specs.
                </p>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 sm:p-6 space-y-4 overflow-y-auto overflow-x-hidden flex-1">
              {formError && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center space-x-2">
                  <AlertTriangle className="w-4 h-4 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Product Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-600 focus:bg-white text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Category *
                  </label>
                  <select
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-600 focus:bg-white text-slate-900"
                  >
                    {categoryOptions.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Short Description *
                </label>
                <input
                  type="text"
                  required
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({ ...formData, shortDescription: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-600 focus:bg-white text-slate-900"
                />
              </div>

              {/* Uploaded Product Images Only (with per-image Delete & Cover selection) */}
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="block text-xs font-bold text-slate-700">
                    Product Images ({formData.images.length})
                  </label>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0052CC] hover:bg-[#003D99] text-white text-xs font-bold rounded-lg cursor-pointer shrink-0 transition-colors">
                    {uploadingImage ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Upload className="w-3.5 h-3.5" />
                    )}
                    <span>{uploadingImage ? 'Uploading...' : 'Upload Image(s)'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="hidden"
                      disabled={uploadingImage}
                      onChange={async (e) => {
                        const files = Array.from(e.target.files || []);
                        if (files.length === 0) return;
                        setUploadingImage(true);
                        setFormError('');
                        const uploadedUrls: string[] = [];
                        for (const file of files) {
                          const result = await uploadAdminImage(file);
                          if (result.url) {
                            uploadedUrls.push(result.url);
                          } else if (result.error) {
                            setFormError(result.error);
                          }
                        }
                        if (uploadedUrls.length > 0) {
                          setFormData((prev) => ({
                            ...prev,
                            images: [...prev.images, ...uploadedUrls],
                          }));
                        }
                        e.target.value = '';
                        setUploadingImage(false);
                      }}
                    />
                  </label>
                </div>

                {formData.images.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                    {formData.images.map((imgUrl, idx) => (
                      <div
                        key={`${imgUrl}-${idx}`}
                        className={`rounded-xl overflow-hidden border bg-white flex flex-col ${
                          idx === 0 ? 'border-[#0052CC] ring-2 ring-[#0052CC]/20' : 'border-slate-200'
                        }`}
                      >
                        <div className="px-2 py-1.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-1">
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold ${
                            idx === 0 ? 'bg-[#0052CC] text-white' : 'bg-slate-200 text-slate-700'
                          }`}>
                            {idx === 0 ? '#1 Cover' : `#${idx + 1}`}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleRemoveImage(idx)}
                            aria-label={`Delete image ${idx + 1}`}
                            title={`Delete image #${idx + 1}`}
                            className="p-1 rounded-md text-red-600 hover:bg-red-50 hover:text-red-700 cursor-pointer transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="relative h-28 w-full bg-[#F8FAFC]">
                          <Image
                            src={imgUrl}
                            alt={`Product image ${idx + 1}`}
                            fill
                            sizes="(max-width: 640px) 50vw, 160px"
                            className="object-contain p-1.5"
                          />
                        </div>

                        {idx > 0 && (
                          <button
                            type="button"
                            onClick={() => handleSetCoverImage(idx)}
                            title="Set as main cover image"
                            className="w-full py-1.5 px-2 bg-slate-50 hover:bg-blue-50 border-t border-slate-200 text-slate-700 hover:text-[#0052CC] text-[11px] font-bold inline-flex items-center justify-center gap-1 cursor-pointer transition-colors"
                          >
                            <Star className="w-3 h-3 text-[#0052CC]" />
                            <span>Set Cover</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center text-xs text-slate-500">
                    No product images uploaded yet. Click <strong>Upload Image(s)</strong> above to add one or multiple photos.
                  </div>
                )}

                <div className="flex flex-wrap sm:flex-nowrap items-center gap-2">
                  <input
                    type="text"
                    value={customImageUrl}
                    onChange={(e) => setCustomImageUrl(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddImageUrl();
                      }
                    }}
                    placeholder="Optional: paste an image URL and click Add"
                    className="flex-1 min-w-0 w-full sm:w-auto px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-blue-600 text-slate-900 font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleAddImageUrl}
                    disabled={!customImageUrl.trim()}
                    className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-50 text-slate-800 text-xs font-bold rounded-lg cursor-pointer transition-colors shrink-0"
                  >
                    Add URL
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Stock Status</label>
                  <select
                    value={formData.stockStatus}
                    onChange={(e) => setFormData({ ...formData, stockStatus: e.target.value })}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-600 text-slate-900"
                  >
                    <option value="In Stock">In Stock</option>
                    <option value="Low Stock">Low Stock</option>
                    <option value="Out of Stock">Out of Stock</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Quantity</label>
                  <input
                    type="number"
                    min="0"
                    value={formData.stockQuantity}
                    onChange={(e) =>
                      setFormData({ ...formData, stockQuantity: Number(e.target.value) })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-600 text-slate-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Est. Price</label>
                  <input
                    type="text"
                    value={formData.priceEstimate}
                    onChange={(e) => setFormData({ ...formData, priceEstimate: e.target.value })}
                    placeholder="e.g. On Request"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-600 text-slate-900"
                  />
                </div>
              </div>

              {/* Technical Specifications */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Technical Specifications
                </span>
                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Material
                    </label>
                    <input
                      type="text"
                      value={formData.specMaterial}
                      onChange={(e) => setFormData({ ...formData, specMaterial: e.target.value })}
                      placeholder="Enter material"
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Dimensions / Size
                    </label>
                    <input
                      type="text"
                      value={formData.specSize}
                      onChange={(e) => setFormData({ ...formData, specSize: e.target.value })}
                      placeholder="Enter size / dimensions"
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-600 mb-1">
                      Standards
                    </label>
                    <input
                      type="text"
                      value={formData.specStandards}
                      onChange={(e) => setFormData({ ...formData, specStandards: e.target.value })}
                      placeholder="Enter standards"
                      className="w-full px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-100 rounded-lg"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting || uploadingImage}
                  className="px-6 py-2 bg-[#0066FF] hover:bg-[#0052CC] disabled:opacity-60 text-white text-xs font-bold rounded-lg shadow-xs transition-colors flex items-center space-x-1.5"
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  <span>{editingId ? 'Update Product' : 'Save Product'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs animate-in fade-in">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 shadow-2xl border border-slate-200 text-center">
            <div className="w-12 h-12 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto mb-3">
              <Trash2 className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-slate-900 text-base">Delete Product?</h4>
            <p className="text-xs text-slate-500 mt-1 mb-5">
              Are you sure you want to delete this product? This action cannot be undone.
            </p>
            <div className="flex items-center justify-center space-x-3">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 border border-slate-200 rounded-lg text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                disabled={submitting}
                className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold shadow-xs transition-colors flex items-center space-x-1.5"
              >
                {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                <span>Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
