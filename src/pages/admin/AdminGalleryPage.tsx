import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { GENERATED_IMAGES, IMAGE_PRESET_OPTIONS } from '../../data/mockData';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { SmartImage } from '../../components/ui/SmartImage';
import { useToast } from '../../components/ui/ToastProvider';
import { GalleryCategory, GalleryItem } from '../../types/academy';

export const AdminGalleryPage: React.FC = () => {
  const { state, addGalleryItem, updateGalleryItem, deleteGalleryItem, toggleGalleryPublish } =
    useAcademy();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryItem | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<GalleryItem | null>(null);

  const [form, setForm] = useState<Omit<GalleryItem, 'id'>>({
    title: '',
    category: 'Campus',
    caption: '',
    image: GENERATED_IMAGES.heroCampus,
    published: true,
    date: '2026-12-06',
  });

  const openAdd = () => {
    setEditing(null);
    setForm({
      title: '',
      category: 'Campus',
      caption: '',
      image: GENERATED_IMAGES.heroCampus,
      published: true,
      date: '2026-12-06',
    });
    setModalOpen(true);
  };

  const openEdit = (item: GalleryItem) => {
    setEditing(item);
    setForm({ ...item });
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.image.trim()) {
      showToast('Title and image URL/preset are required.', 'error');
      return;
    }
    if (editing) {
      updateGalleryItem({ ...form, id: editing.id });
      showToast(`Updated gallery item "${form.title}".`, 'success');
    } else {
      addGalleryItem(form);
      showToast(`Added gallery item "${form.title}".`, 'success');
    }
    setModalOpen(false);
  };

  return (
    <DashboardLayout role="admin" pageTitle="Gallery">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#172033]">Gallery Management</h1>
            <p className="text-sm text-[#64748B] mt-0.5">
              Manage campus photo entries, categories, live previews, and publishing status.
            </p>
          </div>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Gallery Item</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {state.gallery.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] bg-slate-100 overflow-hidden">
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex-1 flex flex-col">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="text-[#64748B]">{item.category}</span>
                  <span className={item.published ? 'text-emerald-700 font-medium' : 'text-amber-700 font-medium'}>
                    {item.published ? 'Published' : 'Hidden'}
                  </span>
                </div>
                <h2 className="text-sm font-semibold text-[#172033]">{item.title}</h2>
                <p className="text-xs text-[#64748B] mt-1 line-clamp-2 flex-1">{item.caption}</p>

                <div className="mt-3 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => {
                      toggleGalleryPublish(item.id);
                      showToast(
                        item.published ? 'Gallery item hidden.' : 'Gallery item published.',
                        'info'
                      );
                    }}
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#173B73] hover:underline"
                  >
                    {item.published ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" /> Hide
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" /> Publish
                      </>
                    )}
                  </button>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(item)}
                      className="p-1.5 text-slate-500 hover:text-[#173B73] hover:bg-slate-100 rounded-lg"
                      aria-label={`Edit ${item.title}`}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(item)}
                      className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg"
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Gallery Item' : 'Add Gallery Item'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as GalleryCategory })
                }
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              >
                <option value="Campus">Campus</option>
                <option value="Classrooms">Classrooms</option>
                <option value="Labs">Labs</option>
                <option value="Library">Library</option>
                <option value="Seminars">Seminars</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">
              Image Source (Preset or URL) *
            </label>
            <select
              value={
                IMAGE_PRESET_OPTIONS.some((p) => p.value === form.image) ? form.image : 'custom'
              }
              onChange={(e) => {
                if (e.target.value !== 'custom') setForm({ ...form, image: e.target.value });
              }}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg mb-2"
            >
              {IMAGE_PRESET_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
              <option value="custom">Custom Image URL</option>
            </select>
            <input
              type="text"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>

          <div className="aspect-[16/9] max-h-44 rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
            <SmartImage
              src={form.image}
              alt={form.title || 'Preview'}
              fallbackTitle={form.title || 'Preview'}
              className="w-full h-full object-cover"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">Caption</label>
            <textarea
              rows={2}
              value={form.caption}
              onChange={(e) => setForm({ ...form, caption: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>

          <label className="flex items-center gap-2 text-sm text-[#172033]">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
              className="rounded border-slate-300"
            />
            <span>Publish to Public Gallery</span>
          </label>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 text-sm font-medium text-[#172033] border border-slate-200 rounded-lg"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 text-sm font-medium text-white bg-[#173B73] rounded-lg"
            >
              {editing ? 'Save Item' : 'Add Item'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteGalleryItem(deleteTarget.id);
            showToast('Deleted gallery item.', 'info');
          }
        }}
        title="Delete Gallery Item"
        description={`Remove "${deleteTarget?.title}" from the gallery?`}
        confirmLabel="Delete"
      />
    </DashboardLayout>
  );
};
