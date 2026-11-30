
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\DocumentController;

Route::middleware(['auth'])->group(function () {

    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])
        ->name('dashboard');

    // Documents
    Route::get('/documents', [DocumentController::class, 'index'])
        ->name('documents.index');

    Route::post('/documents', [DocumentController::class, 'store'])
        ->name('documents.store');

    Route::post('/documents/categories', [DocumentController::class, 'storeCategory'])
    ->name('documents.categories.store');

    Route::delete('/documents/categories/{id}', [DocumentController::class, 'destroyCategory'])
        ->name('documents.categories.destroy');
        
    Route::get('/documents/{id}/preview', [DocumentController::class, 'preview'])
    ->name('documents.preview');

    Route::get('/documents/{id}/download', [DocumentController::class, 'download'])
        ->name('documents.download');

    Route::put('/documents/{id}', [DocumentController::class, 'update'])
        ->name('documents.update');

});
