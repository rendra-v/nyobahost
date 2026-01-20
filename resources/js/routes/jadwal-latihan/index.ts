import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\JadwalLatihanController::create
 * @see app/Http/Controllers/JadwalLatihanController.php:17
 * @route '/profile/jadwal-latihan/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/profile/jadwal-latihan/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\JadwalLatihanController::create
 * @see app/Http/Controllers/JadwalLatihanController.php:17
 * @route '/profile/jadwal-latihan/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\JadwalLatihanController::create
 * @see app/Http/Controllers/JadwalLatihanController.php:17
 * @route '/profile/jadwal-latihan/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\JadwalLatihanController::create
 * @see app/Http/Controllers/JadwalLatihanController.php:17
 * @route '/profile/jadwal-latihan/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\JadwalLatihanController::create
 * @see app/Http/Controllers/JadwalLatihanController.php:17
 * @route '/profile/jadwal-latihan/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\JadwalLatihanController::create
 * @see app/Http/Controllers/JadwalLatihanController.php:17
 * @route '/profile/jadwal-latihan/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\JadwalLatihanController::create
 * @see app/Http/Controllers/JadwalLatihanController.php:17
 * @route '/profile/jadwal-latihan/create'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\JadwalLatihanController::store
 * @see app/Http/Controllers/JadwalLatihanController.php:25
 * @route '/profile/jadwal-latihan'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/profile/jadwal-latihan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\JadwalLatihanController::store
 * @see app/Http/Controllers/JadwalLatihanController.php:25
 * @route '/profile/jadwal-latihan'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\JadwalLatihanController::store
 * @see app/Http/Controllers/JadwalLatihanController.php:25
 * @route '/profile/jadwal-latihan'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\JadwalLatihanController::store
 * @see app/Http/Controllers/JadwalLatihanController.php:25
 * @route '/profile/jadwal-latihan'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\JadwalLatihanController::store
 * @see app/Http/Controllers/JadwalLatihanController.php:25
 * @route '/profile/jadwal-latihan'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\JadwalLatihanController::show
 * @see app/Http/Controllers/JadwalLatihanController.php:63
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
export const show = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/profile/jadwal-latihan/{jadwalLatihan}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\JadwalLatihanController::show
 * @see app/Http/Controllers/JadwalLatihanController.php:63
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
show.url = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { jadwalLatihan: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { jadwalLatihan: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    jadwalLatihan: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        jadwalLatihan: typeof args.jadwalLatihan === 'object'
                ? args.jadwalLatihan.id
                : args.jadwalLatihan,
                }

    return show.definition.url
            .replace('{jadwalLatihan}', parsedArgs.jadwalLatihan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\JadwalLatihanController::show
 * @see app/Http/Controllers/JadwalLatihanController.php:63
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
show.get = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\JadwalLatihanController::show
 * @see app/Http/Controllers/JadwalLatihanController.php:63
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
show.head = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\JadwalLatihanController::show
 * @see app/Http/Controllers/JadwalLatihanController.php:63
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
    const showForm = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\JadwalLatihanController::show
 * @see app/Http/Controllers/JadwalLatihanController.php:63
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
        showForm.get = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\JadwalLatihanController::show
 * @see app/Http/Controllers/JadwalLatihanController.php:63
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
        showForm.head = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\JadwalLatihanController::edit
 * @see app/Http/Controllers/JadwalLatihanController.php:78
 * @route '/profile/jadwal-latihan/{jadwalLatihan}/edit'
 */
export const edit = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/profile/jadwal-latihan/{jadwalLatihan}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\JadwalLatihanController::edit
 * @see app/Http/Controllers/JadwalLatihanController.php:78
 * @route '/profile/jadwal-latihan/{jadwalLatihan}/edit'
 */
edit.url = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { jadwalLatihan: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { jadwalLatihan: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    jadwalLatihan: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        jadwalLatihan: typeof args.jadwalLatihan === 'object'
                ? args.jadwalLatihan.id
                : args.jadwalLatihan,
                }

    return edit.definition.url
            .replace('{jadwalLatihan}', parsedArgs.jadwalLatihan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\JadwalLatihanController::edit
 * @see app/Http/Controllers/JadwalLatihanController.php:78
 * @route '/profile/jadwal-latihan/{jadwalLatihan}/edit'
 */
edit.get = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\JadwalLatihanController::edit
 * @see app/Http/Controllers/JadwalLatihanController.php:78
 * @route '/profile/jadwal-latihan/{jadwalLatihan}/edit'
 */
edit.head = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\JadwalLatihanController::edit
 * @see app/Http/Controllers/JadwalLatihanController.php:78
 * @route '/profile/jadwal-latihan/{jadwalLatihan}/edit'
 */
    const editForm = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\JadwalLatihanController::edit
 * @see app/Http/Controllers/JadwalLatihanController.php:78
 * @route '/profile/jadwal-latihan/{jadwalLatihan}/edit'
 */
        editForm.get = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\JadwalLatihanController::edit
 * @see app/Http/Controllers/JadwalLatihanController.php:78
 * @route '/profile/jadwal-latihan/{jadwalLatihan}/edit'
 */
        editForm.head = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\JadwalLatihanController::update
 * @see app/Http/Controllers/JadwalLatihanController.php:93
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
export const update = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/profile/jadwal-latihan/{jadwalLatihan}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\JadwalLatihanController::update
 * @see app/Http/Controllers/JadwalLatihanController.php:93
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
update.url = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { jadwalLatihan: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { jadwalLatihan: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    jadwalLatihan: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        jadwalLatihan: typeof args.jadwalLatihan === 'object'
                ? args.jadwalLatihan.id
                : args.jadwalLatihan,
                }

    return update.definition.url
            .replace('{jadwalLatihan}', parsedArgs.jadwalLatihan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\JadwalLatihanController::update
 * @see app/Http/Controllers/JadwalLatihanController.php:93
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
update.put = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\JadwalLatihanController::update
 * @see app/Http/Controllers/JadwalLatihanController.php:93
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
    const updateForm = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\JadwalLatihanController::update
 * @see app/Http/Controllers/JadwalLatihanController.php:93
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
        updateForm.put = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\JadwalLatihanController::destroy
 * @see app/Http/Controllers/JadwalLatihanController.php:131
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
export const destroy = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/profile/jadwal-latihan/{jadwalLatihan}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\JadwalLatihanController::destroy
 * @see app/Http/Controllers/JadwalLatihanController.php:131
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
destroy.url = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { jadwalLatihan: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { jadwalLatihan: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    jadwalLatihan: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        jadwalLatihan: typeof args.jadwalLatihan === 'object'
                ? args.jadwalLatihan.id
                : args.jadwalLatihan,
                }

    return destroy.definition.url
            .replace('{jadwalLatihan}', parsedArgs.jadwalLatihan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\JadwalLatihanController::destroy
 * @see app/Http/Controllers/JadwalLatihanController.php:131
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
destroy.delete = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\JadwalLatihanController::destroy
 * @see app/Http/Controllers/JadwalLatihanController.php:131
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
    const destroyForm = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\JadwalLatihanController::destroy
 * @see app/Http/Controllers/JadwalLatihanController.php:131
 * @route '/profile/jadwal-latihan/{jadwalLatihan}'
 */
        destroyForm.delete = (args: { jadwalLatihan: string | number | { id: string | number } } | [jadwalLatihan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const jadwalLatihan = {
    create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default jadwalLatihan