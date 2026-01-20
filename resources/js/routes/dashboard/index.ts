import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
/**
 * @see routes/web.php:170
 * @route '/dashboard/puskaka'
 */
export const puskaka = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: puskaka.url(options),
    method: 'get',
})

puskaka.definition = {
    methods: ["get","head"],
    url: '/dashboard/puskaka',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:170
 * @route '/dashboard/puskaka'
 */
puskaka.url = (options?: RouteQueryOptions) => {
    return puskaka.definition.url + queryParams(options)
}

/**
 * @see routes/web.php:170
 * @route '/dashboard/puskaka'
 */
puskaka.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: puskaka.url(options),
    method: 'get',
})
/**
 * @see routes/web.php:170
 * @route '/dashboard/puskaka'
 */
puskaka.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: puskaka.url(options),
    method: 'head',
})

    /**
 * @see routes/web.php:170
 * @route '/dashboard/puskaka'
 */
    const puskakaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: puskaka.url(options),
        method: 'get',
    })

            /**
 * @see routes/web.php:170
 * @route '/dashboard/puskaka'
 */
        puskakaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: puskaka.url(options),
            method: 'get',
        })
            /**
 * @see routes/web.php:170
 * @route '/dashboard/puskaka'
 */
        puskakaForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: puskaka.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    puskaka.form = puskakaForm
const dashboard = {
    puskaka: Object.assign(puskaka, puskaka),
}

export default dashboard