import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\ManajemenKegiatanController::index
 * @see app/Http/Controllers/ManajemenKegiatanController.php:17
 * @route '/manajemen-kegiatan'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/manajemen-kegiatan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ManajemenKegiatanController::index
 * @see app/Http/Controllers/ManajemenKegiatanController.php:17
 * @route '/manajemen-kegiatan'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ManajemenKegiatanController::index
 * @see app/Http/Controllers/ManajemenKegiatanController.php:17
 * @route '/manajemen-kegiatan'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ManajemenKegiatanController::index
 * @see app/Http/Controllers/ManajemenKegiatanController.php:17
 * @route '/manajemen-kegiatan'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ManajemenKegiatanController::index
 * @see app/Http/Controllers/ManajemenKegiatanController.php:17
 * @route '/manajemen-kegiatan'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ManajemenKegiatanController::index
 * @see app/Http/Controllers/ManajemenKegiatanController.php:17
 * @route '/manajemen-kegiatan'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ManajemenKegiatanController::index
 * @see app/Http/Controllers/ManajemenKegiatanController.php:17
 * @route '/manajemen-kegiatan'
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
* @see \App\Http\Controllers\ManajemenKegiatanController::detail
 * @see app/Http/Controllers/ManajemenKegiatanController.php:106
 * @route '/manajemen-kegiatan/detail/{id}'
 */
export const detail = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: detail.url(args, options),
    method: 'get',
})

detail.definition = {
    methods: ["get","head"],
    url: '/manajemen-kegiatan/detail/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ManajemenKegiatanController::detail
 * @see app/Http/Controllers/ManajemenKegiatanController.php:106
 * @route '/manajemen-kegiatan/detail/{id}'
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
* @see \App\Http\Controllers\ManajemenKegiatanController::detail
 * @see app/Http/Controllers/ManajemenKegiatanController.php:106
 * @route '/manajemen-kegiatan/detail/{id}'
 */
detail.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: detail.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ManajemenKegiatanController::detail
 * @see app/Http/Controllers/ManajemenKegiatanController.php:106
 * @route '/manajemen-kegiatan/detail/{id}'
 */
detail.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: detail.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ManajemenKegiatanController::detail
 * @see app/Http/Controllers/ManajemenKegiatanController.php:106
 * @route '/manajemen-kegiatan/detail/{id}'
 */
    const detailForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: detail.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ManajemenKegiatanController::detail
 * @see app/Http/Controllers/ManajemenKegiatanController.php:106
 * @route '/manajemen-kegiatan/detail/{id}'
 */
        detailForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: detail.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ManajemenKegiatanController::detail
 * @see app/Http/Controllers/ManajemenKegiatanController.php:106
 * @route '/manajemen-kegiatan/detail/{id}'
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
* @see \App\Http\Controllers\ManajemenKegiatanController::updateReview
 * @see app/Http/Controllers/ManajemenKegiatanController.php:157
 * @route '/manajemen-kegiatan/{id}/update-review'
 */
export const updateReview = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateReview.url(args, options),
    method: 'post',
})

updateReview.definition = {
    methods: ["post"],
    url: '/manajemen-kegiatan/{id}/update-review',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ManajemenKegiatanController::updateReview
 * @see app/Http/Controllers/ManajemenKegiatanController.php:157
 * @route '/manajemen-kegiatan/{id}/update-review'
 */
updateReview.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return updateReview.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ManajemenKegiatanController::updateReview
 * @see app/Http/Controllers/ManajemenKegiatanController.php:157
 * @route '/manajemen-kegiatan/{id}/update-review'
 */
updateReview.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateReview.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\ManajemenKegiatanController::updateReview
 * @see app/Http/Controllers/ManajemenKegiatanController.php:157
 * @route '/manajemen-kegiatan/{id}/update-review'
 */
    const updateReviewForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateReview.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ManajemenKegiatanController::updateReview
 * @see app/Http/Controllers/ManajemenKegiatanController.php:157
 * @route '/manajemen-kegiatan/{id}/update-review'
 */
        updateReviewForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateReview.url(args, options),
            method: 'post',
        })
    
    updateReview.form = updateReviewForm
/**
* @see \App\Http\Controllers\ManajemenKegiatanController::exportMethod
 * @see app/Http/Controllers/ManajemenKegiatanController.php:214
 * @route '/manajemen-kegiatan/export'
 */
export const exportMethod = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(options),
    method: 'get',
})

exportMethod.definition = {
    methods: ["get","head"],
    url: '/manajemen-kegiatan/export',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ManajemenKegiatanController::exportMethod
 * @see app/Http/Controllers/ManajemenKegiatanController.php:214
 * @route '/manajemen-kegiatan/export'
 */
exportMethod.url = (options?: RouteQueryOptions) => {
    return exportMethod.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ManajemenKegiatanController::exportMethod
 * @see app/Http/Controllers/ManajemenKegiatanController.php:214
 * @route '/manajemen-kegiatan/export'
 */
exportMethod.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ManajemenKegiatanController::exportMethod
 * @see app/Http/Controllers/ManajemenKegiatanController.php:214
 * @route '/manajemen-kegiatan/export'
 */
exportMethod.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportMethod.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ManajemenKegiatanController::exportMethod
 * @see app/Http/Controllers/ManajemenKegiatanController.php:214
 * @route '/manajemen-kegiatan/export'
 */
    const exportMethodForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportMethod.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ManajemenKegiatanController::exportMethod
 * @see app/Http/Controllers/ManajemenKegiatanController.php:214
 * @route '/manajemen-kegiatan/export'
 */
        exportMethodForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ManajemenKegiatanController::exportMethod
 * @see app/Http/Controllers/ManajemenKegiatanController.php:214
 * @route '/manajemen-kegiatan/export'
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
const manajemenKegiatan = {
    index: Object.assign(index, index),
detail: Object.assign(detail, detail),
updateReview: Object.assign(updateReview, updateReview),
export: Object.assign(exportMethod, exportMethod),
}

export default manajemenKegiatan