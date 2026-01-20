import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\LandingController::index
 * @see app/Http/Controllers/LandingController.php:20
 * @route '/'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LandingController::index
 * @see app/Http/Controllers/LandingController.php:20
 * @route '/'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LandingController::index
 * @see app/Http/Controllers/LandingController.php:20
 * @route '/'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LandingController::index
 * @see app/Http/Controllers/LandingController.php:20
 * @route '/'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LandingController::index
 * @see app/Http/Controllers/LandingController.php:20
 * @route '/'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LandingController::index
 * @see app/Http/Controllers/LandingController.php:20
 * @route '/'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LandingController::index
 * @see app/Http/Controllers/LandingController.php:20
 * @route '/'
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
* @see \App\Http\Controllers\LandingController::showOrmawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
export const showOrmawa = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showOrmawa.url(args, options),
    method: 'get',
})

showOrmawa.definition = {
    methods: ["get","head"],
    url: '/ormawa/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LandingController::showOrmawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
showOrmawa.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return showOrmawa.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LandingController::showOrmawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
showOrmawa.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: showOrmawa.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LandingController::showOrmawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
showOrmawa.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: showOrmawa.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LandingController::showOrmawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
    const showOrmawaForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: showOrmawa.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LandingController::showOrmawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
        showOrmawaForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: showOrmawa.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LandingController::showOrmawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
        showOrmawaForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: showOrmawa.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    showOrmawa.form = showOrmawaForm
const LandingController = { index, showOrmawa }

export default LandingController