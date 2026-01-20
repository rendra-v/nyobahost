import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\ProgramKerjaController::index
 * @see app/Http/Controllers/ProgramKerjaController.php:14
 * @route '/program-kerja'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/program-kerja',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ProgramKerjaController::index
 * @see app/Http/Controllers/ProgramKerjaController.php:14
 * @route '/program-kerja'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProgramKerjaController::index
 * @see app/Http/Controllers/ProgramKerjaController.php:14
 * @route '/program-kerja'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ProgramKerjaController::index
 * @see app/Http/Controllers/ProgramKerjaController.php:14
 * @route '/program-kerja'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ProgramKerjaController::index
 * @see app/Http/Controllers/ProgramKerjaController.php:14
 * @route '/program-kerja'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ProgramKerjaController::index
 * @see app/Http/Controllers/ProgramKerjaController.php:14
 * @route '/program-kerja'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ProgramKerjaController::index
 * @see app/Http/Controllers/ProgramKerjaController.php:14
 * @route '/program-kerja'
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
* @see \App\Http\Controllers\ProgramKerjaController::create
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/program-kerja/tambah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ProgramKerjaController::create
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProgramKerjaController::create
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ProgramKerjaController::create
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ProgramKerjaController::create
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ProgramKerjaController::create
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ProgramKerjaController::create
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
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
* @see \App\Http\Controllers\ProgramKerjaController::store
 * @see app/Http/Controllers/ProgramKerjaController.php:28
 * @route '/program-kerja'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/program-kerja',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ProgramKerjaController::store
 * @see app/Http/Controllers/ProgramKerjaController.php:28
 * @route '/program-kerja'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProgramKerjaController::store
 * @see app/Http/Controllers/ProgramKerjaController.php:28
 * @route '/program-kerja'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\ProgramKerjaController::store
 * @see app/Http/Controllers/ProgramKerjaController.php:28
 * @route '/program-kerja'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ProgramKerjaController::store
 * @see app/Http/Controllers/ProgramKerjaController.php:28
 * @route '/program-kerja'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\ProgramKerjaController::show
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
 */
export const show = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/program-kerja/detail/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ProgramKerjaController::show
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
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
* @see \App\Http\Controllers\ProgramKerjaController::show
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
 */
show.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ProgramKerjaController::show
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
 */
show.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ProgramKerjaController::show
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
 */
    const showForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ProgramKerjaController::show
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
 */
        showForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ProgramKerjaController::show
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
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
* @see \App\Http\Controllers\ProgramKerjaController::edit
 * @see app/Http/Controllers/ProgramKerjaController.php:87
 * @route '/program-kerja/edit/{id}'
 */
export const edit = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/program-kerja/edit/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ProgramKerjaController::edit
 * @see app/Http/Controllers/ProgramKerjaController.php:87
 * @route '/program-kerja/edit/{id}'
 */
edit.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return edit.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProgramKerjaController::edit
 * @see app/Http/Controllers/ProgramKerjaController.php:87
 * @route '/program-kerja/edit/{id}'
 */
edit.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ProgramKerjaController::edit
 * @see app/Http/Controllers/ProgramKerjaController.php:87
 * @route '/program-kerja/edit/{id}'
 */
edit.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ProgramKerjaController::edit
 * @see app/Http/Controllers/ProgramKerjaController.php:87
 * @route '/program-kerja/edit/{id}'
 */
    const editForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ProgramKerjaController::edit
 * @see app/Http/Controllers/ProgramKerjaController.php:87
 * @route '/program-kerja/edit/{id}'
 */
        editForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ProgramKerjaController::edit
 * @see app/Http/Controllers/ProgramKerjaController.php:87
 * @route '/program-kerja/edit/{id}'
 */
        editForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\ProgramKerjaController::update
 * @see app/Http/Controllers/ProgramKerjaController.php:104
 * @route '/program-kerja/{id}'
 */
export const update = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/program-kerja/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\ProgramKerjaController::update
 * @see app/Http/Controllers/ProgramKerjaController.php:104
 * @route '/program-kerja/{id}'
 */
update.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return update.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProgramKerjaController::update
 * @see app/Http/Controllers/ProgramKerjaController.php:104
 * @route '/program-kerja/{id}'
 */
update.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\ProgramKerjaController::update
 * @see app/Http/Controllers/ProgramKerjaController.php:104
 * @route '/program-kerja/{id}'
 */
    const updateForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ProgramKerjaController::update
 * @see app/Http/Controllers/ProgramKerjaController.php:104
 * @route '/program-kerja/{id}'
 */
        updateForm.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\ProgramKerjaController::ajukan
 * @see app/Http/Controllers/ProgramKerjaController.php:143
 * @route '/program-kerja/ajukan/{id}'
 */
export const ajukan = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: ajukan.url(args, options),
    method: 'put',
})

ajukan.definition = {
    methods: ["put"],
    url: '/program-kerja/ajukan/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\ProgramKerjaController::ajukan
 * @see app/Http/Controllers/ProgramKerjaController.php:143
 * @route '/program-kerja/ajukan/{id}'
 */
ajukan.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return ajukan.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProgramKerjaController::ajukan
 * @see app/Http/Controllers/ProgramKerjaController.php:143
 * @route '/program-kerja/ajukan/{id}'
 */
ajukan.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: ajukan.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\ProgramKerjaController::ajukan
 * @see app/Http/Controllers/ProgramKerjaController.php:143
 * @route '/program-kerja/ajukan/{id}'
 */
    const ajukanForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: ajukan.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ProgramKerjaController::ajukan
 * @see app/Http/Controllers/ProgramKerjaController.php:143
 * @route '/program-kerja/ajukan/{id}'
 */
        ajukanForm.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: ajukan.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    ajukan.form = ajukanForm
/**
* @see \App\Http\Controllers\ProgramKerjaController::destroy
 * @see app/Http/Controllers/ProgramKerjaController.php:160
 * @route '/program-kerja/{id}'
 */
export const destroy = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/program-kerja/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\ProgramKerjaController::destroy
 * @see app/Http/Controllers/ProgramKerjaController.php:160
 * @route '/program-kerja/{id}'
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
* @see \App\Http\Controllers\ProgramKerjaController::destroy
 * @see app/Http/Controllers/ProgramKerjaController.php:160
 * @route '/program-kerja/{id}'
 */
destroy.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\ProgramKerjaController::destroy
 * @see app/Http/Controllers/ProgramKerjaController.php:160
 * @route '/program-kerja/{id}'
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
* @see \App\Http\Controllers\ProgramKerjaController::destroy
 * @see app/Http/Controllers/ProgramKerjaController.php:160
 * @route '/program-kerja/{id}'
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
const ProgramKerjaController = { index, create, store, show, edit, update, ajukan, destroy }

export default ProgramKerjaController