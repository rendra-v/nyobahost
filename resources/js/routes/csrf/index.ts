import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
 * @see routes/web.php:24
 * @route '/sanctum/csrf-cookie'
 */
export const cookie = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cookie.url(options),
    method: 'get',
})

cookie.definition = {
    methods: ["get","head"],
    url: '/sanctum/csrf-cookie',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:24
 * @route '/sanctum/csrf-cookie'
 */
cookie.url = (options?: RouteQueryOptions) => {
    return cookie.definition.url + queryParams(options)
}

/**
 * @see routes/web.php:24
 * @route '/sanctum/csrf-cookie'
 */
cookie.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: cookie.url(options),
    method: 'get',
})
/**
 * @see routes/web.php:24
 * @route '/sanctum/csrf-cookie'
 */
cookie.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: cookie.url(options),
    method: 'head',
})

    /**
 * @see routes/web.php:24
 * @route '/sanctum/csrf-cookie'
 */
    const cookieForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: cookie.url(options),
        method: 'get',
    })

            /**
 * @see routes/web.php:24
 * @route '/sanctum/csrf-cookie'
 */
        cookieForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cookie.url(options),
            method: 'get',
        })
            /**
 * @see routes/web.php:24
 * @route '/sanctum/csrf-cookie'
 */
        cookieForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: cookie.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    cookie.form = cookieForm
const csrf = {
    cookie: Object.assign(cookie, cookie),
}

export default csrf