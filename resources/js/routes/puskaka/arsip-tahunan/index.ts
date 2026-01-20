import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\ArsipTahunanController::index
 * @see app/Http/Controllers/ArsipTahunanController.php:16
 * @route '/puskaka/arsip-tahunan'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/puskaka/arsip-tahunan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ArsipTahunanController::index
 * @see app/Http/Controllers/ArsipTahunanController.php:16
 * @route '/puskaka/arsip-tahunan'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ArsipTahunanController::index
 * @see app/Http/Controllers/ArsipTahunanController.php:16
 * @route '/puskaka/arsip-tahunan'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ArsipTahunanController::index
 * @see app/Http/Controllers/ArsipTahunanController.php:16
 * @route '/puskaka/arsip-tahunan'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ArsipTahunanController::index
 * @see app/Http/Controllers/ArsipTahunanController.php:16
 * @route '/puskaka/arsip-tahunan'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ArsipTahunanController::index
 * @see app/Http/Controllers/ArsipTahunanController.php:16
 * @route '/puskaka/arsip-tahunan'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ArsipTahunanController::index
 * @see app/Http/Controllers/ArsipTahunanController.php:16
 * @route '/puskaka/arsip-tahunan'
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
* @see \App\Http\Controllers\ArsipTahunanController::show
 * @see app/Http/Controllers/ArsipTahunanController.php:74
 * @route '/puskaka/arsip-tahunan/{id}'
 */
export const show = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/puskaka/arsip-tahunan/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ArsipTahunanController::show
 * @see app/Http/Controllers/ArsipTahunanController.php:74
 * @route '/puskaka/arsip-tahunan/{id}'
 */
show.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ArsipTahunanController::show
 * @see app/Http/Controllers/ArsipTahunanController.php:74
 * @route '/puskaka/arsip-tahunan/{id}'
 */
show.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ArsipTahunanController::show
 * @see app/Http/Controllers/ArsipTahunanController.php:74
 * @route '/puskaka/arsip-tahunan/{id}'
 */
show.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ArsipTahunanController::show
 * @see app/Http/Controllers/ArsipTahunanController.php:74
 * @route '/puskaka/arsip-tahunan/{id}'
 */
    const showForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ArsipTahunanController::show
 * @see app/Http/Controllers/ArsipTahunanController.php:74
 * @route '/puskaka/arsip-tahunan/{id}'
 */
        showForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ArsipTahunanController::show
 * @see app/Http/Controllers/ArsipTahunanController.php:74
 * @route '/puskaka/arsip-tahunan/{id}'
 */
        showForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\ArsipTahunanController::destroy
 * @see app/Http/Controllers/ArsipTahunanController.php:101
 * @route '/puskaka/arsip-tahunan/{id}'
 */
export const destroy = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/puskaka/arsip-tahunan/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\ArsipTahunanController::destroy
 * @see app/Http/Controllers/ArsipTahunanController.php:101
 * @route '/puskaka/arsip-tahunan/{id}'
 */
destroy.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return destroy.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ArsipTahunanController::destroy
 * @see app/Http/Controllers/ArsipTahunanController.php:101
 * @route '/puskaka/arsip-tahunan/{id}'
 */
destroy.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\ArsipTahunanController::destroy
 * @see app/Http/Controllers/ArsipTahunanController.php:101
 * @route '/puskaka/arsip-tahunan/{id}'
 */
    const destroyForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ArsipTahunanController::destroy
 * @see app/Http/Controllers/ArsipTahunanController.php:101
 * @route '/puskaka/arsip-tahunan/{id}'
 */
        destroyForm.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const arsipTahunan = {
    index: Object.assign(index, index),
show: Object.assign(show, show),
destroy: Object.assign(destroy, destroy),
}

export default arsipTahunan