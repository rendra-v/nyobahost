import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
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
* @see \App\Http\Controllers\PengajuanKegiatanController::detail
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
 */
export const detail = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: detail.url(args, options),
    method: 'get',
})

detail.definition = {
    methods: ["get","head"],
    url: '/pengajuan-kegiatan/detail/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::detail
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
 */
detail.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return detail.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::detail
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
 */
detail.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: detail.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PengajuanKegiatanController::detail
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
 */
detail.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: detail.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PengajuanKegiatanController::detail
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
 */
    const detailForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: detail.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::detail
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
 */
        detailForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: detail.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::detail
 * @see app/Http/Controllers/PengajuanKegiatanController.php:49
 * @route '/pengajuan-kegiatan/detail/{id}'
 */
        detailForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: detail.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    detail.form = detailForm
/**
* @see \App\Http\Controllers\PengajuanKegiatanController::buatProposal
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
export const buatProposal = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: buatProposal.url(options),
    method: 'get',
})

buatProposal.definition = {
    methods: ["get","head"],
    url: '/pengajuan-kegiatan/buatProposal',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::buatProposal
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
buatProposal.url = (options?: RouteQueryOptions) => {
    return buatProposal.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\PengajuanKegiatanController::buatProposal
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
buatProposal.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: buatProposal.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\PengajuanKegiatanController::buatProposal
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
buatProposal.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: buatProposal.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\PengajuanKegiatanController::buatProposal
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
    const buatProposalForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: buatProposal.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::buatProposal
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
        buatProposalForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: buatProposal.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\PengajuanKegiatanController::buatProposal
 * @see app/Http/Controllers/PengajuanKegiatanController.php:77
 * @route '/pengajuan-kegiatan/buatProposal'
 */
        buatProposalForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: buatProposal.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    buatProposal.form = buatProposalForm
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
const kegiatan = {
    index: Object.assign(index, index),
detail: Object.assign(detail, detail),
buatProposal: Object.assign(buatProposal, buatProposal),
store: Object.assign(store, store),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
ajukan: Object.assign(ajukan, ajukan),
destroy: Object.assign(destroy, destroy),
}

export default kegiatan