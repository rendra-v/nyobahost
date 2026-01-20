import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\KepengurusanController::create
 * @see app/Http/Controllers/KepengurusanController.php:31
 * @route '/profile/kepengurusan/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/profile/kepengurusan/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\KepengurusanController::create
 * @see app/Http/Controllers/KepengurusanController.php:31
 * @route '/profile/kepengurusan/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\KepengurusanController::create
 * @see app/Http/Controllers/KepengurusanController.php:31
 * @route '/profile/kepengurusan/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\KepengurusanController::create
 * @see app/Http/Controllers/KepengurusanController.php:31
 * @route '/profile/kepengurusan/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\KepengurusanController::create
 * @see app/Http/Controllers/KepengurusanController.php:31
 * @route '/profile/kepengurusan/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\KepengurusanController::create
 * @see app/Http/Controllers/KepengurusanController.php:31
 * @route '/profile/kepengurusan/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\KepengurusanController::create
 * @see app/Http/Controllers/KepengurusanController.php:31
 * @route '/profile/kepengurusan/create'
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
* @see \App\Http\Controllers\KepengurusanController::store
 * @see app/Http/Controllers/KepengurusanController.php:39
 * @route '/profile/kepengurusan'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/profile/kepengurusan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\KepengurusanController::store
 * @see app/Http/Controllers/KepengurusanController.php:39
 * @route '/profile/kepengurusan'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\KepengurusanController::store
 * @see app/Http/Controllers/KepengurusanController.php:39
 * @route '/profile/kepengurusan'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\KepengurusanController::store
 * @see app/Http/Controllers/KepengurusanController.php:39
 * @route '/profile/kepengurusan'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\KepengurusanController::store
 * @see app/Http/Controllers/KepengurusanController.php:39
 * @route '/profile/kepengurusan'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\KepengurusanController::show
 * @see app/Http/Controllers/KepengurusanController.php:78
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
export const show = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/profile/kepengurusan/{kepengurusan}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\KepengurusanController::show
 * @see app/Http/Controllers/KepengurusanController.php:78
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
show.url = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { kepengurusan: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { kepengurusan: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    kepengurusan: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        kepengurusan: typeof args.kepengurusan === 'object'
                ? args.kepengurusan.id
                : args.kepengurusan,
                }

    return show.definition.url
            .replace('{kepengurusan}', parsedArgs.kepengurusan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\KepengurusanController::show
 * @see app/Http/Controllers/KepengurusanController.php:78
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
show.get = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\KepengurusanController::show
 * @see app/Http/Controllers/KepengurusanController.php:78
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
show.head = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\KepengurusanController::show
 * @see app/Http/Controllers/KepengurusanController.php:78
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
    const showForm = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\KepengurusanController::show
 * @see app/Http/Controllers/KepengurusanController.php:78
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
        showForm.get = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\KepengurusanController::show
 * @see app/Http/Controllers/KepengurusanController.php:78
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
        showForm.head = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\KepengurusanController::edit
 * @see app/Http/Controllers/KepengurusanController.php:93
 * @route '/profile/kepengurusan/{kepengurusan}/edit'
 */
export const edit = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/profile/kepengurusan/{kepengurusan}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\KepengurusanController::edit
 * @see app/Http/Controllers/KepengurusanController.php:93
 * @route '/profile/kepengurusan/{kepengurusan}/edit'
 */
edit.url = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { kepengurusan: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { kepengurusan: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    kepengurusan: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        kepengurusan: typeof args.kepengurusan === 'object'
                ? args.kepengurusan.id
                : args.kepengurusan,
                }

    return edit.definition.url
            .replace('{kepengurusan}', parsedArgs.kepengurusan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\KepengurusanController::edit
 * @see app/Http/Controllers/KepengurusanController.php:93
 * @route '/profile/kepengurusan/{kepengurusan}/edit'
 */
edit.get = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\KepengurusanController::edit
 * @see app/Http/Controllers/KepengurusanController.php:93
 * @route '/profile/kepengurusan/{kepengurusan}/edit'
 */
edit.head = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\KepengurusanController::edit
 * @see app/Http/Controllers/KepengurusanController.php:93
 * @route '/profile/kepengurusan/{kepengurusan}/edit'
 */
    const editForm = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\KepengurusanController::edit
 * @see app/Http/Controllers/KepengurusanController.php:93
 * @route '/profile/kepengurusan/{kepengurusan}/edit'
 */
        editForm.get = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\KepengurusanController::edit
 * @see app/Http/Controllers/KepengurusanController.php:93
 * @route '/profile/kepengurusan/{kepengurusan}/edit'
 */
        editForm.head = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\KepengurusanController::update
 * @see app/Http/Controllers/KepengurusanController.php:108
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
export const update = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/profile/kepengurusan/{kepengurusan}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\KepengurusanController::update
 * @see app/Http/Controllers/KepengurusanController.php:108
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
update.url = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { kepengurusan: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { kepengurusan: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    kepengurusan: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        kepengurusan: typeof args.kepengurusan === 'object'
                ? args.kepengurusan.id
                : args.kepengurusan,
                }

    return update.definition.url
            .replace('{kepengurusan}', parsedArgs.kepengurusan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\KepengurusanController::update
 * @see app/Http/Controllers/KepengurusanController.php:108
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
update.put = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\KepengurusanController::update
 * @see app/Http/Controllers/KepengurusanController.php:108
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
    const updateForm = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\KepengurusanController::update
 * @see app/Http/Controllers/KepengurusanController.php:108
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
        updateForm.put = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\KepengurusanController::destroy
 * @see app/Http/Controllers/KepengurusanController.php:147
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
export const destroy = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/profile/kepengurusan/{kepengurusan}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\KepengurusanController::destroy
 * @see app/Http/Controllers/KepengurusanController.php:147
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
destroy.url = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { kepengurusan: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { kepengurusan: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    kepengurusan: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        kepengurusan: typeof args.kepengurusan === 'object'
                ? args.kepengurusan.id
                : args.kepengurusan,
                }

    return destroy.definition.url
            .replace('{kepengurusan}', parsedArgs.kepengurusan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\KepengurusanController::destroy
 * @see app/Http/Controllers/KepengurusanController.php:147
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
destroy.delete = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\KepengurusanController::destroy
 * @see app/Http/Controllers/KepengurusanController.php:147
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
    const destroyForm = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\KepengurusanController::destroy
 * @see app/Http/Controllers/KepengurusanController.php:147
 * @route '/profile/kepengurusan/{kepengurusan}'
 */
        destroyForm.delete = (args: { kepengurusan: string | number | { id: string | number } } | [kepengurusan: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const kepengurusan = {
    create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default kepengurusan