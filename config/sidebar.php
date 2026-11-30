<?php

return [
    [
        'label' => 'Dashboard',
        'route' => 'dashboard',
        'icon' => 'LayoutDashboard',
    ],
    [
        'label' => 'Manajemen Dokumen',
        'icon' => 'Folder',
        'children' => [
            [
                'label' => 'Semua Dokumen',
                'route' => 'documents.index',
            ],
            [
                'label' => 'Kategori Dokumen',
                'route' => 'document-categories.index',
            ],
        ],
    ],
    [
        'label' => 'Catatan',
        'route' => 'notes.index',
        'icon' => 'NotebookPen',
    ],
    [
        'label' => 'Tugas',
        'route' => 'tasks.index',
        'icon' => 'ClipboardList',
    ],
    [
        'label' => 'Keuangan',
        'icon' => 'Wallet',
        'children' => [
            [
                'label' => 'Transaksi',
                'route' => 'transactions.index',
            ],
            [
                'label' => 'Anggaran',
                'route' => 'budgets.index',
            ],
        ],
    ],
    [
        'label' => 'Kalender',
        'route' => 'calendar.index',
        'icon' => 'CalendarDays',
    ],
];