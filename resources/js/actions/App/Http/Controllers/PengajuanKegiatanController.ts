import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\PengajuanKegiatanController::index
 * @see app/Http/Controllers/PengajuanKegiatanController.php:15
 * @route '/pengajuan-kegiatan'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pengajuan-kegiatan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::index
 * @see app/Http/Controllers/PengajuanKegiatanController.php:15
 * @route '/pengajuan-kegiatan'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::index
 * @see app/Http/Controllers/PengajuanKegiatanController.php:15
 * @route '/pengajuan-kegiatan'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PengajuanKegiatanController::index
 * @see app/Http/Controllers/PengajuanKegiatanController.php:15
 * @route '/pengajuan-kegiatan'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PengajuanKegiatanController::index
 * @see app/Http/Controllers/PengajuanKegiatanController.php:15
 * @route '/pengajuan-kegiatan'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::index
 * @see app/Http/Controllers/PengajuanKegiatanController.php:15
 * @route '/pengajuan-kegiatan'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::index
 * @see app/Http/Controllers/PengajuanKegiatanController.php:15
 * @route '/pengajuan-kegiatan'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::show
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
 */
export const show = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/pengajuan-kegiatan/detail/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::show
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::show
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
 */
show.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PengajuanKegiatanController::show
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
 */
show.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PengajuanKegiatanController::show
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
 */
    const showForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::show
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
 */
        showForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::show
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::create
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/pengajuan-kegiatan/buatProposal',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::create
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::create
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PengajuanKegiatanController::create
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PengajuanKegiatanController::create
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::create
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::create
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::store
 * @see app/Http/Controllers/PengajuanKegiatanController.php:90
 * @route '/pengajuan-kegiatan'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pengajuan-kegiatan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::store
 * @see app/Http/Controllers/PengajuanKegiatanController.php:90
 * @route '/pengajuan-kegiatan'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::store
 * @see app/Http/Controllers/PengajuanKegiatanController.php:90
 * @route '/pengajuan-kegiatan'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\PengajuanKegiatanController::store
 * @see app/Http/Controllers/PengajuanKegiatanController.php:90
 * @route '/pengajuan-kegiatan'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::store
 * @see app/Http/Controllers/PengajuanKegiatanController.php:90
 * @route '/pengajuan-kegiatan'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\PengajuanKegiatanController::edit
 * @see app/Http/Controllers/PengajuanKegiatanController.php:163
 * @route '/pengajuan-kegiatan/edit/{id}'
 */
export const edit = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/pengajuan-kegiatan/edit/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::edit
 * @see app/Http/Controllers/PengajuanKegiatanController.php:163
 * @route '/pengajuan-kegiatan/edit/{id}'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::edit
 * @see app/Http/Controllers/PengajuanKegiatanController.php:163
 * @route '/pengajuan-kegiatan/edit/{id}'
 */
edit.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PengajuanKegiatanController::edit
 * @see app/Http/Controllers/PengajuanKegiatanController.php:163
 * @route '/pengajuan-kegiatan/edit/{id}'
 */
edit.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PengajuanKegiatanController::edit
 * @see app/Http/Controllers/PengajuanKegiatanController.php:163
 * @route '/pengajuan-kegiatan/edit/{id}'
 */
    const editForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::edit
 * @see app/Http/Controllers/PengajuanKegiatanController.php:163
 * @route '/pengajuan-kegiatan/edit/{id}'
 */
        editForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::edit
 * @see app/Http/Controllers/PengajuanKegiatanController.php:163
 * @route '/pengajuan-kegiatan/edit/{id}'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::update
 * @see app/Http/Controllers/PengajuanKegiatanController.php:188
 * @route '/pengajuan-kegiatan/{id}'
 */
export const update = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/pengajuan-kegiatan/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::update
 * @see app/Http/Controllers/PengajuanKegiatanController.php:188
 * @route '/pengajuan-kegiatan/{id}'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::update
 * @see app/Http/Controllers/PengajuanKegiatanController.php:188
 * @route '/pengajuan-kegiatan/{id}'
 */
update.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\PengajuanKegiatanController::update
 * @see app/Http/Controllers/PengajuanKegiatanController.php:188
 * @route '/pengajuan-kegiatan/{id}'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::update
 * @see app/Http/Controllers/PengajuanKegiatanController.php:188
 * @route '/pengajuan-kegiatan/{id}'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::ajukan
 * @see app/Http/Controllers/PengajuanKegiatanController.php:268
 * @route '/pengajuan-kegiatan/ajukan/{id}'
 */
export const ajukan = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: ajukan.url(args, options),
    method: 'put',
})

ajukan.definition = {
    methods: ["put"],
    url: '/pengajuan-kegiatan/ajukan/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::ajukan
 * @see app/Http/Controllers/PengajuanKegiatanController.php:268
 * @route '/pengajuan-kegiatan/ajukan/{id}'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::ajukan
 * @see app/Http/Controllers/PengajuanKegiatanController.php:268
 * @route '/pengajuan-kegiatan/ajukan/{id}'
 */
ajukan.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: ajukan.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\PengajuanKegiatanController::ajukan
 * @see app/Http/Controllers/PengajuanKegiatanController.php:268
 * @route '/pengajuan-kegiatan/ajukan/{id}'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::ajukan
 * @see app/Http/Controllers/PengajuanKegiatanController.php:268
 * @route '/pengajuan-kegiatan/ajukan/{id}'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::destroy
 * @see app/Http/Controllers/PengajuanKegiatanController.php:289
 * @route '/pengajuan-kegiatan/{id}'
 */
export const destroy = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pengajuan-kegiatan/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::destroy
 * @see app/Http/Controllers/PengajuanKegiatanController.php:289
 * @route '/pengajuan-kegiatan/{id}'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::destroy
 * @see app/Http/Controllers/PengajuanKegiatanController.php:289
 * @route '/pengajuan-kegiatan/{id}'
 */
destroy.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\PengajuanKegiatanController::destroy
 * @see app/Http/Controllers/PengajuanKegiatanController.php:289
 * @route '/pengajuan-kegiatan/{id}'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::destroy
 * @see app/Http/Controllers/PengajuanKegiatanController.php:289
 * @route '/pengajuan-kegiatan/{id}'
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
const PengajuanKegiatanController = { index, show, create, store, edit, update, ajukan, destroy }

export default PengajuanKegiatanController