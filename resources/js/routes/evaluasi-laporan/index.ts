import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\EvaluasiLaporanController::index
 * @see app/Http/Controllers/EvaluasiLaporanController.php:16
 * @route '/evaluasi-laporan'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/evaluasi-laporan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\EvaluasiLaporanController::index
 * @see app/Http/Controllers/EvaluasiLaporanController.php:16
 * @route '/evaluasi-laporan'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\EvaluasiLaporanController::index
 * @see app/Http/Controllers/EvaluasiLaporanController.php:16
 * @route '/evaluasi-laporan'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\EvaluasiLaporanController::index
 * @see app/Http/Controllers/EvaluasiLaporanController.php:16
 * @route '/evaluasi-laporan'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\EvaluasiLaporanController::index
 * @see app/Http/Controllers/EvaluasiLaporanController.php:16
 * @route '/evaluasi-laporan'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\EvaluasiLaporanController::index
 * @see app/Http/Controllers/EvaluasiLaporanController.php:16
 * @route '/evaluasi-laporan'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\EvaluasiLaporanController::index
 * @see app/Http/Controllers/EvaluasiLaporanController.php:16
 * @route '/evaluasi-laporan'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\EvaluasiLaporanController::detail
 * @see app/Http/Controllers/EvaluasiLaporanController.php:119
 * @route '/evaluasi-laporan/detail/{id}'
 */
export const detail = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: detail.url(args, options),
    method: 'get',
})

detail.definition = {
    methods: ["get","head"],
    url: '/evaluasi-laporan/detail/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\EvaluasiLaporanController::detail
 * @see app/Http/Controllers/EvaluasiLaporanController.php:119
 * @route '/evaluasi-laporan/detail/{id}'
 */
detail.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return detail.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\EvaluasiLaporanController::detail
 * @see app/Http/Controllers/EvaluasiLaporanController.php:119
 * @route '/evaluasi-laporan/detail/{id}'
 */
detail.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: detail.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\EvaluasiLaporanController::detail
 * @see app/Http/Controllers/EvaluasiLaporanController.php:119
 * @route '/evaluasi-laporan/detail/{id}'
 */
detail.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: detail.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\EvaluasiLaporanController::detail
 * @see app/Http/Controllers/EvaluasiLaporanController.php:119
 * @route '/evaluasi-laporan/detail/{id}'
 */
    const detailForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: detail.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\EvaluasiLaporanController::detail
 * @see app/Http/Controllers/EvaluasiLaporanController.php:119
 * @route '/evaluasi-laporan/detail/{id}'
 */
        detailForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: detail.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\EvaluasiLaporanController::detail
 * @see app/Http/Controllers/EvaluasiLaporanController.php:119
 * @route '/evaluasi-laporan/detail/{id}'
 */
        detailForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: detail.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    detail.form = detailForm
/**
* @see \App\Http\Controllers\EvaluasiLaporanController::updateStatus
 * @see app/Http/Controllers/EvaluasiLaporanController.php:171
 * @route '/evaluasi-laporan/{id}/update-status'
 */
export const updateStatus = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateStatus.url(args, options),
    method: 'post',
})

updateStatus.definition = {
    methods: ["post"],
    url: '/evaluasi-laporan/{id}/update-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\EvaluasiLaporanController::updateStatus
 * @see app/Http/Controllers/EvaluasiLaporanController.php:171
 * @route '/evaluasi-laporan/{id}/update-status'
 */
updateStatus.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { id: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                }

    return updateStatus.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\EvaluasiLaporanController::updateStatus
 * @see app/Http/Controllers/EvaluasiLaporanController.php:171
 * @route '/evaluasi-laporan/{id}/update-status'
 */
updateStatus.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateStatus.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\EvaluasiLaporanController::updateStatus
 * @see app/Http/Controllers/EvaluasiLaporanController.php:171
 * @route '/evaluasi-laporan/{id}/update-status'
 */
    const updateStatusForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateStatus.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\EvaluasiLaporanController::updateStatus
 * @see app/Http/Controllers/EvaluasiLaporanController.php:171
 * @route '/evaluasi-laporan/{id}/update-status'
 */
        updateStatusForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateStatus.url(args, options),
            method: 'post',
        })
    
    updateStatus.form = updateStatusForm
/**
* @see \App\Http\Controllers\EvaluasiLaporanController::exportMethod
 * @see app/Http/Controllers/EvaluasiLaporanController.php:220
 * @route '/evaluasi-laporan/export'
 */
export const exportMethod = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(options),
    method: 'get',
})

exportMethod.definition = {
    methods: ["get","head"],
    url: '/evaluasi-laporan/export',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\EvaluasiLaporanController::exportMethod
 * @see app/Http/Controllers/EvaluasiLaporanController.php:220
 * @route '/evaluasi-laporan/export'
 */
exportMethod.url = (options?: RouteQueryOptions) => {
    return exportMethod.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\EvaluasiLaporanController::exportMethod
 * @see app/Http/Controllers/EvaluasiLaporanController.php:220
 * @route '/evaluasi-laporan/export'
 */
exportMethod.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\EvaluasiLaporanController::exportMethod
 * @see app/Http/Controllers/EvaluasiLaporanController.php:220
 * @route '/evaluasi-laporan/export'
 */
exportMethod.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportMethod.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\EvaluasiLaporanController::exportMethod
 * @see app/Http/Controllers/EvaluasiLaporanController.php:220
 * @route '/evaluasi-laporan/export'
 */
    const exportMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportMethod.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\EvaluasiLaporanController::exportMethod
 * @see app/Http/Controllers/EvaluasiLaporanController.php:220
 * @route '/evaluasi-laporan/export'
 */
        exportMethodForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\EvaluasiLaporanController::exportMethod
 * @see app/Http/Controllers/EvaluasiLaporanController.php:220
 * @route '/evaluasi-laporan/export'
 */
        exportMethodForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportMethod.form = exportMethodForm
const evaluasiLaporan = {
    index: Object.assign(index, index),
detail: Object.assign(detail, detail),
updateStatus: Object.assign(updateStatus, updateStatus),
export: Object.assign(exportMethod, exportMethod),
}

export default evaluasiLaporan