<?php

namespace App\Providers;

use Illuminate\Foundation\Support\Providers\RouteServiceProvider as ServiceProvider;
use Illuminate\Support\Facades\Route;

class RouteServiceProvider extends ServiceProvider
{
    /**
     * Namespace untuk controller aplikasi.
     *
     * @var string|null
     */
    protected $namespace = 'App\Http\Controllers';

    /**
     * Bootstrapping route model bindings, pattern filters, dll.
     */
    public function boot()
    {
        parent::boot();
    }

    /**
     * Definisikan route aplikasi.
     */
    public function map()
    {
        $this->mapApiRoutes();
        $this->mapWebRoutes();
    }

    protected function mapApiRoutes()
    {
        Route::prefix('api')
            ->middleware('api')
            ->namespace($this->namespace)
            ->group(base_path('routes/api.php'));
    }

    /**
     * Definisikan route web dengan middleware "web".
     */
    protected function mapWebRoutes()
    {
        Route::middleware('web')
            ->namespace($this->namespace)
            ->group(base_path('routes/web.php'));
    }
}
