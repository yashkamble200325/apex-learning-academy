import React, { useState } from 'react';
import { Plus, Pencil, Trash2, Eye, EyeOff } from 'lucide-react';
import { useAcademy } from '../../context/AcademyContext';
import { IMAGE_PRESET_OPTIONS } from '../../data/mockData';
import { DashboardLayout } from '../../components/layout/DashboardLayout';
import { Modal } from '../../components/ui/Modal';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { SmartImage } from '../../components/ui/SmartImage';
import { useToast } from '../../components/ui/ToastProvider';
import { Course } from '../../types/academy';

const emptyForm = (): Omit<Course, 'id'> => ({
  slug: '',
  title: '',
  category: 'Entrance Exams',
  duration: '',
  eligibility: '',
  subjects: ['Physics', 'Chemistry', 'Mathematics'],
  highlights: ['Small cohort mentoring', 'Weekly mock tests'],
  batchSize: 'Max 36 Students',
  scheduleSummary: '5 Days/Week',
  shortDescription: '',
  overview: '',
  curriculum: [{ module: 'Phase 1: Core Foundations', topics: 'Core syllabus topics' }],
  image: IMAGE_PRESET_OPTIONS[0].value,
  published: true,
});

export const AdminCoursesPage: React.FC = () => {
  const { state, addCourse, updateCourse, deleteCourse, toggleCoursePublish } = useAcademy();
  const { showToast } = useToast();

  const [modalOpen, setModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Course | null>(null);

  const [form, setForm] = useState<Omit<Course, 'id'>>(emptyForm);
  const [subjectsText, setSubjectsText] = useState('Physics, Chemistry, Mathematics');
  const [highlightsText, setHighlightsText] = useState(
    'Small cohort mentoring\nWeekly diagnostic mock tests'
  );

  const openAdd = () => {
    setEditingCourse(null);
    const blank = emptyForm();
    setForm(blank);
    setSubjectsText(blank.subjects.join(', '));
    setHighlightsText(blank.highlights.join('\n'));
    setModalOpen(true);
  };

  const openEdit = (course: Course) => {
    setEditingCourse(course);
    setForm({ ...course });
    setSubjectsText(course.subjects.join(', '));
    setHighlightsText(course.highlights.join('\n'));
    setModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.duration.trim() || !form.eligibility.trim()) {
      showToast('Title, duration, and eligibility are required.', 'error');
      return;
    }

    const computedSlug =
      form.slug.trim() ||
      form.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

    const payload: Omit<Course, 'id'> = {
      ...form,
      slug: computedSlug,
      subjects: subjectsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      highlights: highlightsText
        .split('\n')
        .map((h) => h.trim())
        .filter(Boolean),
    };

    if (editingCourse) {
      updateCourse({ ...payload, id: editingCourse.id });
      showToast(`Updated course "${payload.title}".`, 'success');
    } else {
      addCourse(payload);
      showToast(`Added new course "${payload.title}".`, 'success');
    }
    setModalOpen(false);
  };

  return (
    <DashboardLayout role="admin" pageTitle="Courses">
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#172033]">Courses Management</h1>
            <p className="text-sm text-[#64748B] mt-0.5">
              Changes to courses or publish status immediately update the public website.
            </p>
          </div>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Add Course</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {state.courses.map((course) => (
            <div
              key={course.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                <SmartImage
                  src={course.image}
                  alt={course.title}
                  fallbackTitle={course.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <div className="flex items-center justify-between gap-2 text-xs mb-2">
                  <span className="text-[#64748B]">{course.category}</span>
                  <span
                    className={`font-medium ${
                      course.published ? 'text-emerald-700' : 'text-amber-700'
                    }`}
                  >
                    {course.published ? 'Published' : 'Unpublished'}
                  </span>
                </div>
                <h2 className="text-lg font-semibold text-[#172033]">{course.title}</h2>
                <p className="text-xs text-[#64748B] mt-1">
                  Slug: <span className="font-mono">/courses/{course.slug}</span> · {course.duration}
                </p>
                <p className="text-sm text-[#64748B] mt-2 line-clamp-2 flex-1">
                  {course.shortDescription}
                </p>

                <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      toggleCoursePublish(course.id);
                      showToast(
                        course.published ? 'Course hidden from public site.' : 'Course published.',
                        'info'
                      );
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#173B73] hover:underline"
                  >
                    {course.published ? (
                      <>
                        <EyeOff className="w-3.5 h-3.5" /> Unpublish
                      </>
                    ) : (
                      <>
                        <Eye className="w-3.5 h-3.5" /> Publish
                      </>
                    )}
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEdit(course)}
                      className="p-1.5 text-[#64748B] hover:text-[#173B73] hover:bg-slate-100 rounded-lg"
                      aria-label={`Edit ${course.title}`}
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(course)}
                      className="p-1.5 text-[#64748B] hover:text-red-600 hover:bg-red-50 rounded-lg"
                      aria-label={`Delete ${course.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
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
        title={editingCourse ? 'Edit Course' : 'Add New Course'}
        maxWidthClass="max-w-2xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Course Title *</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">URL Slug</label>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => setForm({ ...form, slug: e.target.value })}
                placeholder="auto-generated-from-title"
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Category</label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as Course['category'] })
                }
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              >
                <option value="Entrance Exams">Entrance Exams</option>
                <option value="Board & Science">Board & Science</option>
                <option value="Foundation">Foundation</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Duration *</label>
              <input
                type="text"
                value={form.duration}
                onChange={(e) => setForm({ ...form, duration: e.target.value })}
                placeholder="e.g. 2 Years Integrated"
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Eligibility *</label>
              <input
                type="text"
                value={form.eligibility}
                onChange={(e) => setForm({ ...form, eligibility: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#172033] mb-1">Batch Size</label>
              <input
                type="text"
                value={form.batchSize}
                onChange={(e) => setForm({ ...form, batchSize: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">
              Subjects (comma-separated)
            </label>
            <input
              type="text"
              value={subjectsText}
              onChange={(e) => setSubjectsText(e.target.value)}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">
              Course Image Preset or URL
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
              placeholder="/src/assets/images/..."
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">
              Short Card Description
            </label>
            <textarea
              rows={2}
              value={form.shortDescription}
              onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">
              Detailed Course Overview
            </label>
            <textarea
              rows={3}
              value={form.overview}
              onChange={(e) => setForm({ ...form, overview: e.target.value })}
              className="w-full px-3 py-2 text-sm bg-[#F8FAFC] border border-slate-200 rounded-lg"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#172033] mb-1">
              Highlights (one per line)
            </label>
            <textarea
              rows={3}
              value={highlightsText}
              onChange={(e) => setHighlightsText(e.target.value)}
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
            <span>Publish immediately on public website</span>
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
              className="px-4 py-2 text-sm font-medium text-white bg-[#173B73] hover:bg-[#102A54] rounded-lg"
            >
              {editingCourse ? 'Save Changes' : 'Create Course'}
            </button>
          </div>
        </form>
      </Modal>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteCourse(deleteTarget.id);
            showToast(`Deleted course "${deleteTarget.title}".`, 'info');
          }
        }}
        title="Delete Course"
        description={`Remove "${deleteTarget?.title}" from the academy catalog?`}
        confirmLabel="Delete Course"
      />
    </DashboardLayout>
  );
};
