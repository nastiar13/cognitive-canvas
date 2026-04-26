import { useEffect, useState } from 'react';
import { RefreshCw, Plus, ChevronDown, UploadCloud, FileText, Trash2 } from 'lucide-react';
import { useProducts } from '@/hooks/useProducts';
import DataTable from '@/components/ui/DataTable';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Drawer from '@/components/ui/Drawer';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import Spinner from '@/components/ui/Spinner';
import Switch from '@/components/ui/Switch';
import { PRODUCT_CATEGORIES } from '@/config/constants';

const COLUMNS = [
  { key: 'name', label: 'Product' },
  { key: 'sku', label: 'SKU' },
  { key: 'category', label: 'Category' },
  { key: 'price', label: 'Price', render: (v) => `$${Number(v).toFixed(2)}` },
  { key: 'stock', label: 'Stock' },
  { key: 'syncStatus', label: 'Sync', render: (v) => <Badge variant={v} /> },
];

const EMPTY_FORM = { name: '', sku: '', category: 'Electronics', price: '', stock: '', description: '' };

export default function ProductCatalogPage() {
  const { products, isLoading, fetchProducts, saveProduct, removeProduct, triggerSync } = useProducts();
  const [syncing, setSyncing] = useState(false);
  const [selected, setSelected] = useState(null);   // drawer
  const [showAdd, setShowAdd] = useState(false);  // modal
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const handleSync = async () => {
    setSyncing(true);
    try { await triggerSync(); } finally { setSyncing(false); }
  };

  const handleRowClick = (row) => setSelected(row);

  const handleFormChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try
    {
      if (selected?.id)
      {
        await saveProduct(form, selected.id);
        setSelected(null);
      } else
      {
        await saveProduct({ ...form, price: parseFloat(form.price), stock: parseInt(form.stock) });
        setShowAdd(false);
        setForm(EMPTY_FORM);
      }
    } finally
    {
      setSaving(false);
    }
  };

  const filtered = products.filter((p) =>
    !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#191c1e] tracking-tight">Product Catalog</h2>
          <p className="text-sm text-[#9ea5b0]">{products.length} products total</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            placeholder="Search…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="rounded-xl bg-white px-3 py-2 text-xs text-[#191c1e] placeholder:text-[#9ea5b0] ring-1 ring-[#e0e3e5] focus:outline-none focus:ring-[#4648d4]/30 w-40"
          />
          <Button variant="secondary" size="sm" onClick={handleSync} disabled={syncing}>
            {syncing ? <Spinner size="sm" /> : <RefreshCw size={14} />}
            Sync KB
          </Button>
          <Button size="sm" onClick={() => { setForm(EMPTY_FORM); setShowAdd(true); }}>
            <Plus size={14} /> Add Product
          </Button>
        </div>
      </div>

      {/* Table */}
      <DataTable
        columns={COLUMNS}
        rows={filtered}
        isLoading={isLoading}
        emptyMessage="No products found."
        onRowClick={handleRowClick}
      />

      {/* ── Product Detail Drawer ── */}
      <Drawer open={!!selected} onClose={() => setSelected(null)} title="Edit Product">
        {selected && (
          <form onSubmit={handleSave} className="flex flex-col gap-6 mt-2">

            {/* Image Upload Area */}
            {/* <div className="flex items-center gap-5">
              <div className="h-16 w-16 rounded-[14px] bg-[#191c1e] flex flex-shrink-0 items-center justify-center overflow-hidden shadow-sm">
                {selected.imageUrl ? (
                  <img src={selected.imageUrl} alt="" className="h-full w-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center opacity-80">
                    <div className="h-full w-full bg-[#111315] flex flex-col items-center justify-center px-1">
                      <p className="text-[8px] text-white/50 text-center uppercase">Image</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex flex-col items-start gap-1">
                <Button type="button" variant="secondary" size="sm" className="rounded-full px-4 text-xs bg-[#f2f4f6]" onClick={() => { }}>
                  Change Image
                </Button>
                <p className="text-[10px] text-[#9ea5b0]">JPG, PNG or WEBP. Max 2MB.</p>
              </div>
            </div> */}

            {/* Product Name */}
            <Input label="Product Name" name="name" defaultValue={selected.name} onChange={handleFormChange} className="border border-[#e0e3e5]/50" />

            {/* SKU and Category */}
            <div className="grid grid-cols-2 gap-4">
              <Input label="SKU" name="sku" defaultValue={selected.sku} onChange={handleFormChange} className="border border-[#e0e3e5]/50 bg-white" />

              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#464554] uppercase tracking-wide">Category</label>
                <div className="relative">
                  <select
                    name="category"
                    defaultValue={selected.category}
                    onChange={handleFormChange}
                    className="w-full appearance-none rounded-2xl bg-white px-4 py-2.5 text-sm text-[#191c1e] focus:outline-none focus:ring-2 focus:ring-[#4648d4]/20 border border-[#e0e3e5]/50 transition-shadow"
                  >
                    {PRODUCT_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                  </select>
                  <ChevronDown className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#9ea5b0] pointer-events-none" size={14} />
                </div>
              </div>
            </div>

            {/* Price and Stock */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-[#464554] uppercase tracking-wide">Price</label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9ea5b0] text-sm pointer-events-none">$</span>
                  <input
                    name="price"
                    type="number"
                    step="0.01"
                    defaultValue={selected.price}
                    onChange={handleFormChange}
                    className="w-full rounded-2xl bg-white pl-8 pr-4 py-2.5 text-sm text-[#191c1e] focus:outline-none focus:ring-2 focus:ring-[#4648d4]/20 border border-[#e0e3e5]/50 transition-shadow"
                  />
                </div>
              </div>
              <Input label="Stock Quantity" name="stock" type="number" defaultValue={selected.stock} onChange={handleFormChange} className="border border-[#e0e3e5]/50 bg-white" />
            </div>

            {/* Description */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-medium text-[#464554] uppercase tracking-wide">Description</label>
              <textarea
                name="description"
                defaultValue={selected.description}
                onChange={handleFormChange}
                rows={4}
                className="w-full rounded-2xl bg-white px-4 py-3 text-sm text-[#464554] leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#4648d4]/20 border border-[#e0e3e5]/50 transition-shadow resize-none"
              />
            </div>

            {/* Knowledge Assets (Mocked UI) */}
            {/* <div className="flex flex-col gap-3">
              <label className="text-xs font-medium text-[#464554] uppercase tracking-wide">Knowledge Assets</label>

              <div className="rounded-2xl border-2 border-dashed border-[#c9ccd0] bg-[#f7f9fb] hover:bg-[#f2f4f6] transition-colors p-6 flex flex-col items-center justify-center text-center cursor-pointer">
                <UploadCloud className="text-[#9ea5b0] mb-2" size={20} />
                <p className="text-xs font-medium text-[#191c1e]">Click to upload or drag and drop</p>
                <p className="text-[10px] text-[#9ea5b0] mt-0.5">PDF, DOCX, TXT up to 10MB</p>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#e0e3e5] bg-white p-3 shadow-[0_2px_8px_rgba(25,28,30,0.02)]">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eef1ff] text-[#4648d4]">
                    <FileText size={14} />
                  </div>
                  <div className="flex flex-col">
                    <p className="text-xs font-medium text-[#191c1e] truncate max-w-[180px]">Aura_Studio_Manual_v2.pdf</p>
                    <p className="text-[10px] text-[#9ea5b0] mt-[1px]">2.4 MB</p>
                  </div>
                </div>
                <button type="button" className="text-[#9ea5b0] hover:text-red-500 transition-colors p-1 rounded-md hover:bg-red-50 flex-shrink-0">
                  <Trash2 size={14} />
                </button>
              </div>
            </div> */}

            {/* Product Status */}
            {/* <div className="mt-1 flex items-center justify-between rounded-2xl border border-[#e0e3e5] bg-white p-4 shadow-[0_2px_8px_rgba(25,28,30,0.02)]">
              <div className="flex flex-col">
                <p className="text-sm font-medium text-[#191c1e]">Product Status</p>
                <p className="text-xs text-[#9ea5b0] mt-0.5">Hide this product from your storefront</p>
              </div>
              <Switch checked={false} onChange={() => { }} disabled={false} />
            </div> */}

            {/* Footer Actions */}
            <div className="flex items-center justify-between pt-4 pb-2 border-t border-transparent">
              <button
                type="button"
                onClick={() => { removeProduct(selected.id); setSelected(null); }}
                className="text-xs font-medium text-red-500 hover:text-red-600 px-1 py-2"
              >
                Delete Product
              </button>

              <div className="flex items-center gap-2.5">
                <Button type="button" variant="secondary" size="md" className="rounded-full px-5 py-2 text-sm text-[#464554] bg-[#eaecee] hover:bg-[#e0e3e5]" onClick={() => setSelected(null)}>
                  Cancel
                </Button>
                <Button type="submit" variant="primary" size="md" disabled={saving} className="rounded-full px-5 py-2 text-sm shadow-[0_4px_12px_rgba(70,72,212,0.25)]">
                  {saving ? 'Saving…' : 'Save Changes'}
                </Button>
              </div>
            </div>
          </form>
        )}
      </Drawer>

      {/* ── Add Product Modal ── */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Add New Product">
        <form onSubmit={handleSave} className="flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <Input label="Name" name="name" placeholder="Product name" required onChange={handleFormChange} value={form.name} />
            <Input label="SKU" name="sku" placeholder="SKU-001" required onChange={handleFormChange} value={form.sku} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-[#464554] uppercase tracking-wide">Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleFormChange}
              className="w-full rounded-2xl bg-[#f7f9fb] px-4 py-2.5 text-sm text-[#191c1e] focus:outline-none focus:ring-2 focus:ring-[#4648d4]/20"
            >
              {PRODUCT_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <Input label="Price ($)" name="price" type="number" step="0.01" min="0" placeholder="0.00" required onChange={handleFormChange} value={form.price} />
            <Input label="Stock" name="stock" type="number" min="0" placeholder="0" required onChange={handleFormChange} value={form.stock} />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium text-[#464554] uppercase tracking-wide">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleFormChange}
              placeholder="Describe the product…"
              rows={3}
              className="w-full rounded-2xl bg-[#f7f9fb] px-4 py-2.5 text-sm text-[#191c1e] placeholder:text-[#9ea5b0] focus:outline-none focus:ring-2 focus:ring-[#4648d4]/20 resize-none"
            />
          </div>

          <div className="flex gap-2 pt-1">
            <Button type="button" variant="secondary" size="sm" className="flex-1" onClick={() => setShowAdd(false)}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm" className="flex-1" disabled={saving}>
              {saving ? 'Adding…' : 'Add Product'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
