<?php

namespace App\Http\Controllers;

use App\Services\DashboardCacheService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(
        Request $request,
        DashboardCacheService $dashboardCache
    ): Response {
        $statistics = $dashboardCache->getStatistics(
            $request->user()->id
        );

        return Inertia::render('Dashboard', [
            'statistics' => $statistics,
        ]);
    }
}
