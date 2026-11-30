<?php

namespace App\Http\Controllers;

use App\Models\Document;
use App\Models\DocumentCategory;
use App\Services\DashboardCacheService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;
use Symfony\Component\HttpFoundation\StreamedResponse;

class DocumentController extends Controller
{
    /**
     * Menampilkan daftar dokumen milik user.
     */
    public function index(Request $request): Response
    {
        $userId = $request->user()->id;

        $documents = Document::query()
            ->where('user_id', $userId)
            ->with('category:id,name')
            ->latest()
            ->paginate(10)
            ->withQueryString();

        $categories = DocumentCategory::query()
            ->where('user_id', $userId)
            ->orderBy('name')
            ->get(['id', 'name']);

        return Inertia::render('Documents/Index', [
            'documents' => $documents,
            'categories' => $categories,
        ]);
    }

    /**
     * Mengunggah dokumen baru.
     */
    public function store(
        Request $request,
        DashboardCacheService $dashboardCache
    ) {
        $userId = $request->user()->id;

        $validated = $request->validate([
            'file' => [
                'required',
                'file',
                'max:10240',
                'mimes:pdf,doc,docx,xls,xlsx,ppt,pptx,txt,csv,jpg,jpeg,png,webp',
            ],

            'name' => [
                'required',
                'string',
                'max:255',
            ],

            'category_id' => [
                'nullable',
                'integer',
                Rule::exists('document_categories', 'id')
                    ->where('user_id', $userId),
            ],

            'description' => [
                'nullable',
                'string',
                'max:5000',
            ],
        ]);

        $file = $request->file('file');

        // Simpan file ke private storage.
        $path = $file->store('documents', 'private');

        try {
            Document::create([
                'user_id' => $userId,
                'category_id' => $validated['category_id'] ?? null,
                'name' => $validated['name'],
                'original_name' => $file->getClientOriginalName(),
                'disk' => 'private',
                'path' => $path,
                'mime_type' => $file->getMimeType(),
                'extension' => $file->extension(),
                'size' => $file->getSize(),
                'description' => $validated['description'] ?? null,
            ]);
        } catch (\Throwable $exception) {
            // Hapus file jika penyimpanan database gagal.
            Storage::disk('private')->delete($path);

            throw $exception;
        }

        // Hapus cache dashboard setelah upload berhasil.
        $dashboardCache->clearStatistics($userId);

        return redirect()
            ->route('documents.index')
            ->with('success', 'Dokumen berhasil diunggah.');
    }


/**
 * Menambahkan kategori dokumen.
 */
public function storeCategory(Request $request)
{
    $userId = $request->user()->id;

    $validated = $request->validate([
        'name' => [
            'required',
            'string',
            'max:255',
            Rule::unique('document_categories', 'name')
                ->where('user_id', $userId),
        ],
        'description' => [
            'nullable',
            'string',
            'max:1000',
        ],
    ]);

    DocumentCategory::create([
        'user_id' => $userId,
        'name' => $validated['name'],
        'description' => $validated['description'] ?? null,
    ]);

    return redirect()
        ->route('documents.index')
        ->with('success', 'Kategori berhasil ditambahkan.');
}

/**
 * Menghapus kategori dokumen.
 */
public function destroyCategory(Request $request, int $id)
{
    $category = DocumentCategory::query()
        ->where('user_id', $request->user()->id)
        ->findOrFail($id);

    // Dokumen yang memakai kategori ini akan menjadi tanpa kategori.
    $category->delete();

    return redirect()
        ->route('documents.index')
        ->with('success', 'Kategori berhasil dihapus.');
}

public function preview(Request $request, int $id)
{
    $document = Document::query()
        ->where('user_id', $request->user()->id)
        ->findOrFail($id);

    $disk = Storage::disk($document->disk);

    abort_unless($disk->exists($document->path), 404);

    $mimeType = $document->mime_type ?? 'application/octet-stream';

    $previewableTypes = [
        'application/pdf',
        'image/jpeg',
        'image/png',
        'image/webp',
        'text/plain',
        'text/csv',
    ];

    abort_unless(in_array($mimeType, $previewableTypes, true), 415);

    return response()->file(
        $disk->path($document->path),
        [
            'Content-Type' => $mimeType,
            'Content-Disposition' => 'inline; filename="' .
                addslashes($document->original_name) . '"',
            'X-Content-Type-Options' => 'nosniff',
        ]
    );
}

public function download(Request $request, int $id)
{
    $document = Document::query()
        ->where('user_id', $request->user()->id)
        ->findOrFail($id);

    return Storage::disk($document->disk)->download(
        $document->path,
        $document->original_name
    );
}

public function update(Request $request, int $id)
{
    $userId = $request->user()->id;

    $document = Document::query()
        ->where('user_id', $userId)
        ->findOrFail($id);

    $validated = $request->validate([
        'name' => ['required', 'string', 'max:255'],
        'category_id' => [
            'nullable',
            'integer',
            Rule::exists('document_categories', 'id')
                ->where('user_id', $userId),
        ],
        'description' => ['nullable', 'string', 'max:5000'],
    ]);

    $document->update([
        'name' => $validated['name'],
        'category_id' => $validated['category_id'] ?? null,
        'description' => $validated['description'] ?? null,
    ]);

    app(DashboardCacheService::class)->clearStatistics($userId);

    return redirect()
        ->route('documents.index')
        ->with('success', 'Dokumen berhasil diperbarui.');
}

}
