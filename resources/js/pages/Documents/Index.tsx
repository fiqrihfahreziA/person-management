
import { Head, router, useForm } from '@inertiajs/react';
import { useState, type FormEvent } from 'react';
import AppLayout from '../../layouts/app-layout';

interface Category {
    id: number;
    name: string;
}

interface DocumentItem {
    id: number;
    name: string;
    original_name: string;
    extension: string | null;
    mime_type?: string | null;
    size: number;
    description: string | null;
    created_at: string;
    category: Category | null;
}

interface PaginationLink {
    url: string | null;
    label: string;
    active: boolean;
}

interface DocumentsProps {
    documents: {
        data: DocumentItem[];
        links: PaginationLink[];
        current_page: number;
        last_page: number;
        total: number;
    };
    categories: Category[];
    flash?: {
        success?: string;
    };
}

function formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatDate(date: string): string {
    return new Date(date).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });
}

function isPreviewable(document: DocumentItem): boolean {
    const type = document.mime_type ?? '';

    return [
        'application/pdf',
        'image/jpeg',
        'image/png',
        'image/webp',
        'text/plain',
        'text/csv',
    ].includes(type);
}

export default function Index({
    documents,
    categories,
    flash,
}: DocumentsProps) {
    const [showUpload, setShowUpload] = useState(false);
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingDocument, setEditingDocument] =
        useState<DocumentItem | null>(null);

    const form = useForm<{
        file: File | null;
        name: string;
        category_id: string;
        description: string;
    }>({
        file: null,
        name: '',
        category_id: '',
        description: '',
    });

    const categoryForm = useForm<{
        name: string;
        description: string;
    }>({
        name: '',
        description: '',
    });

    const editForm = useForm<{
        name: string;
        category_id: string;
        description: string;
    }>({
        name: '',
        category_id: '',
        description: '',
    });

    function submitUpload(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        form.post('/documents', {
            forceFormData: true,
            onSuccess: () => {
                form.reset();
                setShowUpload(false);
            },
        });
    }

    function submitCategory(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        categoryForm.post('/documents/categories', {
            preserveScroll: true,
            onSuccess: () => {
                categoryForm.reset();
                setShowCategoryModal(false);
            },
        });
    }

    function closeCategoryModal() {
        setShowCategoryModal(false);
        categoryForm.reset();
    }

    function openEditModal(document: DocumentItem) {
        setEditingDocument(document);

        editForm.setData({
            name: document.name,
            category_id: document.category
                ? String(document.category.id)
                : '',
            description: document.description ?? '',
        });

        editForm.clearErrors();
        setShowEditModal(true);
    }

    function closeEditModal() {
        setShowEditModal(false);
        setEditingDocument(null);
        editForm.reset();
        editForm.clearErrors();
    }

    function submitEdit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!editingDocument) return;

        editForm.put(`/documents/${editingDocument.id}`, {
            preserveScroll: true,
            onSuccess: () => {
                closeEditModal();
            },
        });
    }

    return (
        <AppLayout>
            <Head title="Documents" />

            <div className="space-y-6">
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-foreground">
                            Documents
                        </h1>
                        <p className="mt-1 text-sm text-foreground-secondary">
                            Simpan dan kelola semua dokumen pribadimu.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowUpload(!showUpload)}
                        className="rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition hover:bg-accent-hover"
                    >
                        + Upload Document
                    </button>
                </div>

                {flash?.success && (
                    <div className="rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700 dark:border-green-900 dark:bg-green-950 dark:text-green-300">
                        {flash.success}
                    </div>
                )}

                {/* Form upload */}
                {showUpload && (
                    <section className="rounded-2xl border border-border bg-surface p-5">
                        <h2 className="mb-5 text-lg font-semibold text-foreground">
                            Upload dokumen baru
                        </h2>

                        <form onSubmit={submitUpload} className="space-y-4">
                            <div>
                                <label className="mb-2 block text-sm font-medium text-foreground">
                                    File dokumen
                                </label>

                                <input
                                    type="file"
                                    accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.jpg,.jpeg,.png,.webp"
                                    onChange={(event) => {
                                        const file =
                                            event.target.files?.[0] ?? null;

                                        form.setData('file', file);

                                        if (file && !form.data.name) {
                                            form.setData(
                                                'name',
                                                file.name.replace(/\.[^/.]+$/, ''),
                                            );
                                        }
                                    }}
                                    className="block w-full rounded-xl border border-border bg-background p-3 text-sm text-foreground file:mr-4 file:rounded-lg file:border-0 file:bg-surface-secondary file:px-3 file:py-2 file:text-sm file:font-medium file:text-foreground"
                                />

                                {form.errors.file && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {form.errors.file}
                                    </p>
                                )}

                                <p className="mt-1 text-xs text-foreground-secondary">
                                    Maksimal 10 MB.
                                </p>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-foreground">
                                    Nama dokumen
                                </label>

                                <input
                                    type="text"
                                    value={form.data.name}
                                    onChange={(event) =>
                                        form.setData('name', event.target.value)
                                    }
                                    placeholder="Contoh: KTP, Ijazah, Sertifikat"
                                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
                                />

                                {form.errors.name && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {form.errors.name}
                                    </p>
                                )}
                            </div>

                            <div>
                                <div className="mb-2 flex items-center justify-between">
                                    <label className="block text-sm font-medium text-foreground">
                                        Kategori
                                    </label>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowCategoryModal(true)
                                        }
                                        className="text-xs font-semibold text-accent hover:text-accent-hover"
                                    >
                                        + Tambah Kategori
                                    </button>
                                </div>

                                <select
                                    value={form.data.category_id}
                                    onChange={(event) =>
                                        form.setData(
                                            'category_id',
                                            event.target.value,
                                        )
                                    }
                                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
                                >
                                    <option value="">Tanpa kategori</option>

                                    {categories.map((category) => (
                                        <option
                                            key={category.id}
                                            value={category.id}
                                        >
                                            {category.name}
                                        </option>
                                    ))}
                                </select>

                                {form.errors.category_id && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {form.errors.category_id}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-medium text-foreground">
                                    Deskripsi (opsional)
                                </label>

                                <textarea
                                    value={form.data.description}
                                    onChange={(event) =>
                                        form.setData(
                                            'description',
                                            event.target.value,
                                        )
                                    }
                                    rows={3}
                                    placeholder="Keterangan dokumen..."
                                    className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
                                />

                                {form.errors.description && (
                                    <p className="mt-1 text-sm text-red-500">
                                        {form.errors.description}
                                    </p>
                                )}
                            </div>

                            <div className="flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowUpload(false);
                                        form.reset();
                                    }}
                                    className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground"
                                >
                                    Batal
                                </button>

                                <button
                                    type="submit"
                                    disabled={form.processing}
                                    className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground disabled:opacity-50"
                                >
                                    {form.processing
                                        ? 'Mengunggah...'
                                        : 'Simpan dokumen'}
                                </button>
                            </div>
                        </form>
                    </section>
                )}

                {/* Modal tambah kategori */}
                {showCategoryModal && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) {
                                closeCategoryModal();
                            }
                        }}
                    >
                        <div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="category-modal-title"
                            className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl"
                        >
                            <div className="mb-5 flex items-start justify-between">
                                <div>
                                    <h2
                                        id="category-modal-title"
                                        className="text-lg font-bold text-foreground"
                                    >
                                        Tambah Kategori
                                    </h2>
                                    <p className="mt-1 text-sm text-foreground-secondary">
                                        Buat kategori untuk mengelompokkan dokumen.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={closeCategoryModal}
                                    className="rounded-lg px-3 py-1 text-lg text-foreground-secondary hover:bg-surface-secondary"
                                    aria-label="Tutup modal"
                                >
                                    ×
                                </button>
                            </div>

                            <form
                                onSubmit={submitCategory}
                                className="space-y-4"
                            >
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                        Nama kategori
                                    </label>

                                    <input
                                        type="text"
                                        autoFocus
                                        required
                                        maxLength={255}
                                        value={categoryForm.data.name}
                                        onChange={(event) =>
                                            categoryForm.setData(
                                                'name',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="Contoh: Identitas, Pendidikan, Pekerjaan"
                                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
                                    />

                                    {categoryForm.errors.name && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {categoryForm.errors.name}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                        Deskripsi (opsional)
                                    </label>

                                    <textarea
                                        rows={3}
                                        maxLength={1000}
                                        value={categoryForm.data.description}
                                        onChange={(event) =>
                                            categoryForm.setData(
                                                'description',
                                                event.target.value,
                                            )
                                        }
                                        placeholder="Keterangan kategori..."
                                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
                                    />

                                    {categoryForm.errors.description && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {categoryForm.errors.description}
                                        </p>
                                    )}
                                </div>

                                <div className="flex justify-end gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={closeCategoryModal}
                                        disabled={categoryForm.processing}
                                        className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-surface-secondary"
                                    >
                                        Batal
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={categoryForm.processing}
                                        className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:bg-accent-hover disabled:opacity-50"
                                    >
                                        {categoryForm.processing
                                            ? 'Menyimpan...'
                                            : 'Simpan Kategori'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Modal edit dokumen */}
                {showEditModal && editingDocument && (
                    <div
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                        onMouseDown={(event) => {
                            if (event.target === event.currentTarget) {
                                closeEditModal();
                            }
                        }}
                    >
                        <div
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="edit-modal-title"
                            className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-2xl"
                        >
                            <div className="mb-5 flex items-start justify-between">
                                <div>
                                    <h2
                                        id="edit-modal-title"
                                        className="text-lg font-bold text-foreground"
                                    >
                                        Edit Dokumen
                                    </h2>
                                    <p className="mt-1 text-sm text-foreground-secondary">
                                        Perbarui informasi dokumenmu.
                                    </p>
                                </div>

                                <button
                                    type="button"
                                    onClick={closeEditModal}
                                    className="rounded-lg px-3 py-1 text-lg text-foreground-secondary hover:bg-surface-secondary"
                                    aria-label="Tutup modal"
                                >
                                    ×
                                </button>
                            </div>

                            <form onSubmit={submitEdit} className="space-y-4">
                                <div>
                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                        Nama dokumen
                                    </label>

                                    <input
                                        type="text"
                                        required
                                        maxLength={255}
                                        value={editForm.data.name}
                                        onChange={(event) =>
                                            editForm.setData(
                                                'name',
                                                event.target.value,
                                            )
                                        }
                                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
                                    />

                                    {editForm.errors.name && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {editForm.errors.name}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                        Kategori
                                    </label>

                                    <select
                                        value={editForm.data.category_id}
                                        onChange={(event) =>
                                            editForm.setData(
                                                'category_id',
                                                event.target.value,
                                            )
                                        }
                                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
                                    >
                                        <option value="">Tanpa kategori</option>

                                        {categories.map((category) => (
                                            <option
                                                key={category.id}
                                                value={category.id}
                                            >
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>

                                    {editForm.errors.category_id && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {editForm.errors.category_id}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label className="mb-2 block text-sm font-medium text-foreground">
                                        Deskripsi
                                    </label>

                                    <textarea
                                        rows={3}
                                        maxLength={5000}
                                        value={editForm.data.description}
                                        onChange={(event) =>
                                            editForm.setData(
                                                'description',
                                                event.target.value,
                                            )
                                        }
                                        className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none focus:border-accent"
                                    />

                                    {editForm.errors.description && (
                                        <p className="mt-1 text-sm text-red-500">
                                            {editForm.errors.description}
                                        </p>
                                    )}
                                </div>

                                <div className="flex justify-end gap-3 pt-2">
                                    <button
                                        type="button"
                                        onClick={closeEditModal}
                                        disabled={editForm.processing}
                                        className="rounded-xl border border-border px-4 py-2.5 text-sm font-medium text-foreground hover:bg-surface-secondary"
                                    >
                                        Batal
                                    </button>

                                    <button
                                        type="submit"
                                        disabled={editForm.processing}
                                        className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground hover:bg-accent-hover disabled:opacity-50"
                                    >
                                        {editForm.processing
                                            ? 'Menyimpan...'
                                            : 'Simpan Perubahan'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Daftar dokumen */}
                <section className="overflow-hidden rounded-2xl border border-border bg-surface">
                    <div className="flex items-center justify-between border-b border-border px-5 py-4">
                        <div>
                            <h2 className="font-semibold text-foreground">
                                Semua dokumen
                            </h2>
                            <p className="mt-1 text-xs text-foreground-secondary">
                                {documents.total} dokumen tersimpan
                            </p>
                        </div>
                    </div>

                    {documents.data.length > 0 ? (
                        <div className="divide-y divide-border">
                            {documents.data.map((document) => (
                                <div
                                    key={document.id}
                                    className="flex flex-col gap-3 px-5 py-4 transition hover:bg-surface-secondary sm:flex-row sm:items-center sm:gap-4"
                                >
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-xs font-bold uppercase text-accent">
                                        {document.extension || 'FILE'}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <p className="truncate text-sm font-semibold text-foreground">
                                            {document.name}
                                        </p>
                                        <p className="mt-1 truncate text-xs text-foreground-secondary">
                                            {document.category?.name ??
                                                'Tanpa kategori'}{' '}
                                            · {formatSize(document.size)} ·{' '}
                                            {formatDate(document.created_at)}
                                        </p>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-2">
                                        {isPreviewable(document) && (
                                            <a
                                                href={`/documents/${document.id}/preview`}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground hover:bg-surface-secondary"
                                            >
                                                Preview
                                            </a>
                                        )}

                                        <a
                                            href={`/documents/${document.id}/download`}
                                            className="rounded-lg border border-border px-3 py-2 text-xs font-medium text-foreground hover:bg-surface-secondary"
                                        >
                                            Download
                                        </a>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                openEditModal(document)
                                            }
                                            className="rounded-lg bg-accent/10 px-3 py-2 text-xs font-semibold text-accent hover:bg-accent/20"
                                        >
                                            Edit
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="px-5 py-16 text-center">
                            <div className="mb-3 text-4xl">📁</div>
                            <h3 className="font-semibold text-foreground">
                                Belum ada dokumen
                            </h3>
                            <p className="mt-1 text-sm text-foreground-secondary">
                                Upload dokumen pertamamu untuk mulai mengelola
                                arsip pribadi.
                            </p>
                        </div>
                    )}

                    {documents.last_page > 1 && (
                        <div className="flex flex-wrap items-center justify-center gap-2 border-t border-border p-4">
                            {documents.links.map((link, index) => (
                                <button
                                    key={index}
                                    disabled={!link.url}
                                    onClick={() => {
                                        if (link.url) {
                                            router.visit(link.url, {
                                                preserveScroll: true,
                                            });
                                        }
                                    }}
                                    className={`rounded-lg border px-3 py-2 text-sm ${
                                        link.active
                                            ? 'border-accent bg-accent text-white'
                                            : 'border-border text-foreground hover:bg-surface-secondary'
                                    } disabled:cursor-not-allowed disabled:opacity-40`}
                                    dangerouslySetInnerHTML={{
                                        __html: link.label,
                                    }}
                                />
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </AppLayout>
    );
}
