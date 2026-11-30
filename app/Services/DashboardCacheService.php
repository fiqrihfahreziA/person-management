<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\DB;

class DashboardCacheService
{
    /**
     * Mengambil statistik dashboard dengan cache 5 menit.
     */
    public function getStatistics(int $userId): array
    {
        return Cache::remember(
            $this->cacheKey($userId),
            now()->addMinutes(5),
            function () use ($userId) {
                return [
                    'documents' => DB::table('documents')
                        ->where('user_id', $userId)
                        ->count(),

                    'tasks' => DB::table('tasks')
                        ->where('user_id', $userId)
                        ->count(),

                    'notes' => DB::table('notes')
                        ->where('user_id', $userId)
                        ->count(),

                    'transactions' => DB::table('transactions')
                        ->where('user_id', $userId)
                        ->count(),
                ];
            }
        );
    }

    /**
     * Menghapus cache statistik milik user.
     */
    public function clearStatistics(int $userId): void
    {
        Cache::forget($this->cacheKey($userId));
    }

    /**
     * Membuat cache key yang terpisah untuk setiap user.
     */
    private function cacheKey(int $userId): string
    {
        return "dashboard:statistics:user:{$userId}";
    }
}
