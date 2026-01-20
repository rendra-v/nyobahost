import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\LandingController::ormawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
export const ormawa = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ormawa.url(args, options),
    method: 'get',
})

ormawa.definition = {
    methods: ["get","head"],
    url: '/ormawa/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LandingController::ormawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
ormawa.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return ormawa.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LandingController::ormawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
ormawa.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ormawa.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LandingController::ormawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
ormawa.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ormawa.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LandingController::ormawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
    const ormawaForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: ormawa.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LandingController::ormawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
        ormawaForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: ormawa.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LandingController::ormawa
 * @see app/Http/Controllers/LandingController.php:70
 * @route '/ormawa/{id}'
 */
        ormawaForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: ormawa.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    ormawa.form = ormawaForm
const landing = {
    ormawa: Object.assign(ormawa, ormawa),
}

export default landing