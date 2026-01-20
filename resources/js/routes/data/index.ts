import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../wayfinder'
import ormawa8cd37c from './ormawa'
/**
 * @see routes/web.php:293
 * @route '/data-ormawa'
 */
export const ormawa = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ormawa.url(options),
    method: 'get',
})

ormawa.definition = {
    methods: ["get","head"],
    url: '/data-ormawa',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:293
 * @route '/data-ormawa'
 */
ormawa.url = (options?: RouteQueryOptions) => {
    return ormawa.definition.url + queryParams(options)
}

/**
 * @see routes/web.php:293
 * @route '/data-ormawa'
 */
ormawa.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: ormawa.url(options),
    method: 'get',
})
/**
 * @see routes/web.php:293
 * @route '/data-ormawa'
 */
ormawa.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: ormawa.url(options),
    method: 'head',
})

    /**
 * @see routes/web.php:293
 * @route '/data-ormawa'
 */
    const ormawaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: ormawa.url(options),
        method: 'get',
    })

            /**
 * @see routes/web.php:293
 * @route '/data-ormawa'
 */
        ormawaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: ormawa.url(options),
            method: 'get',
        })
            /**
 * @see routes/web.php:293
 * @route '/data-ormawa'
 */
        ormawaForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: ormawa.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    ormawa.form = ormawaForm
const data = {
    ormawa: Object.assign(ormawa, ormawa8cd37c),
}

export default data