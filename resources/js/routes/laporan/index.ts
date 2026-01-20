import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\LaporanKegiatanController::index
 * @see app/Http/Controllers/LaporanKegiatanController.php:17
 * @route '/laporan-kegiatan'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/laporan-kegiatan',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LaporanKegiatanController::index
 * @see app/Http/Controllers/LaporanKegiatanController.php:17
 * @route '/laporan-kegiatan'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LaporanKegiatanController::index
 * @see app/Http/Controllers/LaporanKegiatanController.php:17
 * @route '/laporan-kegiatan'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LaporanKegiatanController::index
 * @see app/Http/Controllers/LaporanKegiatanController.php:17
 * @route '/laporan-kegiatan'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LaporanKegiatanController::index
 * @see app/Http/Controllers/LaporanKegiatanController.php:17
 * @route '/laporan-kegiatan'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LaporanKegiatanController::index
 * @see app/Http/Controllers/LaporanKegiatanController.php:17
 * @route '/laporan-kegiatan'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LaporanKegiatanController::index
 * @see app/Http/Controllers/LaporanKegiatanController.php:17
 * @route '/laporan-kegiatan'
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
* @see \App\Http\Controllers\LaporanKegiatanController::create
 * @see app/Http/Controllers/LaporanKegiatanController.php:52
 * @route '/laporan-kegiatan/buatlaporanKegiatan/{pengajuan}'
 */
export const create = (args: { pengajuan: string | number } | [pengajuan: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/laporan-kegiatan/buatlaporanKegiatan/{pengajuan}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LaporanKegiatanController::create
 * @see app/Http/Controllers/LaporanKegiatanController.php:52
 * @route '/laporan-kegiatan/buatlaporanKegiatan/{pengajuan}'
 */
create.url = (args: { pengajuan: string | number } | [pengajuan: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { pengajuan: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    pengajuan: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        pengajuan: args.pengajuan,
                }

    return create.definition.url
            .replace('{pengajuan}', parsedArgs.pengajuan.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LaporanKegiatanController::create
 * @see app/Http/Controllers/LaporanKegiatanController.php:52
 * @route '/laporan-kegiatan/buatlaporanKegiatan/{pengajuan}'
 */
create.get = (args: { pengajuan: string | number } | [pengajuan: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LaporanKegiatanController::create
 * @see app/Http/Controllers/LaporanKegiatanController.php:52
 * @route '/laporan-kegiatan/buatlaporanKegiatan/{pengajuan}'
 */
create.head = (args: { pengajuan: string | number } | [pengajuan: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LaporanKegiatanController::create
 * @see app/Http/Controllers/LaporanKegiatanController.php:52
 * @route '/laporan-kegiatan/buatlaporanKegiatan/{pengajuan}'
 */
    const createForm = (args: { pengajuan: string | number } | [pengajuan: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LaporanKegiatanController::create
 * @see app/Http/Controllers/LaporanKegiatanController.php:52
 * @route '/laporan-kegiatan/buatlaporanKegiatan/{pengajuan}'
 */
        createForm.get = (args: { pengajuan: string | number } | [pengajuan: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LaporanKegiatanController::create
 * @see app/Http/Controllers/LaporanKegiatanController.php:52
 * @route '/laporan-kegiatan/buatlaporanKegiatan/{pengajuan}'
 */
        createForm.head = (args: { pengajuan: string | number } | [pengajuan: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\LaporanKegiatanController::store
 * @see app/Http/Controllers/LaporanKegiatanController.php:110
 * @route '/laporan-kegiatan'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/laporan-kegiatan',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\LaporanKegiatanController::store
 * @see app/Http/Controllers/LaporanKegiatanController.php:110
 * @route '/laporan-kegiatan'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\LaporanKegiatanController::store
 * @see app/Http/Controllers/LaporanKegiatanController.php:110
 * @route '/laporan-kegiatan'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\LaporanKegiatanController::store
 * @see app/Http/Controllers/LaporanKegiatanController.php:110
 * @route '/laporan-kegiatan'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\LaporanKegiatanController::store
 * @see app/Http/Controllers/LaporanKegiatanController.php:110
 * @route '/laporan-kegiatan'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\LaporanKegiatanController::detail
 * @see app/Http/Controllers/LaporanKegiatanController.php:157
 * @route '/laporan-kegiatan/detail/{id}'
 */
export const detail = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: detail.url(args, options),
    method: 'get',
})

detail.definition = {
    methods: ["get","head"],
    url: '/laporan-kegiatan/detail/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LaporanKegiatanController::detail
 * @see app/Http/Controllers/LaporanKegiatanController.php:157
 * @route '/laporan-kegiatan/detail/{id}'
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
* @see \App\Http\Controllers\LaporanKegiatanController::detail
 * @see app/Http/Controllers/LaporanKegiatanController.php:157
 * @route '/laporan-kegiatan/detail/{id}'
 */
detail.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: detail.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LaporanKegiatanController::detail
 * @see app/Http/Controllers/LaporanKegiatanController.php:157
 * @route '/laporan-kegiatan/detail/{id}'
 */
detail.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: detail.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LaporanKegiatanController::detail
 * @see app/Http/Controllers/LaporanKegiatanController.php:157
 * @route '/laporan-kegiatan/detail/{id}'
 */
    const detailForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: detail.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LaporanKegiatanController::detail
 * @see app/Http/Controllers/LaporanKegiatanController.php:157
 * @route '/laporan-kegiatan/detail/{id}'
 */
        detailForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: detail.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LaporanKegiatanController::detail
 * @see app/Http/Controllers/LaporanKegiatanController.php:157
 * @route '/laporan-kegiatan/detail/{id}'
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
* @see \App\Http\Controllers\LaporanKegiatanController::edit
 * @see app/Http/Controllers/LaporanKegiatanController.php:188
 * @route '/laporan-kegiatan/edit/{id}'
 */
export const edit = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/laporan-kegiatan/edit/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LaporanKegiatanController::edit
 * @see app/Http/Controllers/LaporanKegiatanController.php:188
 * @route '/laporan-kegiatan/edit/{id}'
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
* @see \App\Http\Controllers\LaporanKegiatanController::edit
 * @see app/Http/Controllers/LaporanKegiatanController.php:188
 * @route '/laporan-kegiatan/edit/{id}'
 */
edit.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LaporanKegiatanController::edit
 * @see app/Http/Controllers/LaporanKegiatanController.php:188
 * @route '/laporan-kegiatan/edit/{id}'
 */
edit.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LaporanKegiatanController::edit
 * @see app/Http/Controllers/LaporanKegiatanController.php:188
 * @route '/laporan-kegiatan/edit/{id}'
 */
    const editForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LaporanKegiatanController::edit
 * @see app/Http/Controllers/LaporanKegiatanController.php:188
 * @route '/laporan-kegiatan/edit/{id}'
 */
        editForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LaporanKegiatanController::edit
 * @see app/Http/Controllers/LaporanKegiatanController.php:188
 * @route '/laporan-kegiatan/edit/{id}'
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
* @see \App\Http\Controllers\LaporanKegiatanController::download
 * @see app/Http/Controllers/LaporanKegiatanController.php:344
 * @route '/laporan-kegiatan/download/{id}/{type}'
 */
export const download = (args: { id: string | number, type: string | number } | [id: string | number, type: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: download.url(args, options),
    method: 'get',
})

download.definition = {
    methods: ["get","head"],
    url: '/laporan-kegiatan/download/{id}/{type}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\LaporanKegiatanController::download
 * @see app/Http/Controllers/LaporanKegiatanController.php:344
 * @route '/laporan-kegiatan/download/{id}/{type}'
 */
download.url = (args: { id: string | number, type: string | number } | [id: string | number, type: string | number ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    id: args[0],
                    type: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        id: args.id,
                                type: args.type,
                }

    return download.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace('{type}', parsedArgs.type.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\LaporanKegiatanController::download
 * @see app/Http/Controllers/LaporanKegiatanController.php:344
 * @route '/laporan-kegiatan/download/{id}/{type}'
 */
download.get = (args: { id: string | number, type: string | number } | [id: string | number, type: string | number ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: download.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\LaporanKegiatanController::download
 * @see app/Http/Controllers/LaporanKegiatanController.php:344
 * @route '/laporan-kegiatan/download/{id}/{type}'
 */
download.head = (args: { id: string | number, type: string | number } | [id: string | number, type: string | number ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: download.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\LaporanKegiatanController::download
 * @see app/Http/Controllers/LaporanKegiatanController.php:344
 * @route '/laporan-kegiatan/download/{id}/{type}'
 */
    const downloadForm = (args: { id: string | number, type: string | number } | [id: string | number, type: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: download.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\LaporanKegiatanController::download
 * @see app/Http/Controllers/LaporanKegiatanController.php:344
 * @route '/laporan-kegiatan/download/{id}/{type}'
 */
        downloadForm.get = (args: { id: string | number, type: string | number } | [id: string | number, type: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: download.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\LaporanKegiatanController::download
 * @see app/Http/Controllers/LaporanKegiatanController.php:344
 * @route '/laporan-kegiatan/download/{id}/{type}'
 */
        downloadForm.head = (args: { id: string | number, type: string | number } | [id: string | number, type: string | number ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: download.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    download.form = downloadForm
/**
* @see \App\Http\Controllers\LaporanKegiatanController::update
 * @see app/Http/Controllers/LaporanKegiatanController.php:219
 * @route '/laporan-kegiatan/update/{id}'
 */
export const update = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/laporan-kegiatan/update/{id}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\LaporanKegiatanController::update
 * @see app/Http/Controllers/LaporanKegiatanController.php:219
 * @route '/laporan-kegiatan/update/{id}'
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
* @see \App\Http\Controllers\LaporanKegiatanController::update
 * @see app/Http/Controllers/LaporanKegiatanController.php:219
 * @route '/laporan-kegiatan/update/{id}'
 */
update.put = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\LaporanKegiatanController::update
 * @see app/Http/Controllers/LaporanKegiatanController.php:219
 * @route '/laporan-kegiatan/update/{id}'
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
* @see \App\Http\Controllers\LaporanKegiatanController::update
 * @see app/Http/Controllers/LaporanKegiatanController.php:219
 * @route '/laporan-kegiatan/update/{id}'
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
* @see \App\Http\Controllers\LaporanKegiatanController::destroy
 * @see app/Http/Controllers/LaporanKegiatanController.php:317
 * @route '/laporan-kegiatan/delete/{id}'
 */
export const destroy = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/laporan-kegiatan/delete/{id}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\LaporanKegiatanController::destroy
 * @see app/Http/Controllers/LaporanKegiatanController.php:317
 * @route '/laporan-kegiatan/delete/{id}'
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
* @see \App\Http\Controllers\LaporanKegiatanController::destroy
 * @see app/Http/Controllers/LaporanKegiatanController.php:317
 * @route '/laporan-kegiatan/delete/{id}'
 */
destroy.delete = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\LaporanKegiatanController::destroy
 * @see app/Http/Controllers/LaporanKegiatanController.php:317
 * @route '/laporan-kegiatan/delete/{id}'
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
* @see \App\Http\Controllers\LaporanKegiatanController::destroy
 * @see app/Http/Controllers/LaporanKegiatanController.php:317
 * @route '/laporan-kegiatan/delete/{id}'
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
/**
* @see \App\Http\Controllers\LaporanKegiatanController::ajukan
 * @see app/Http/Controllers/LaporanKegiatanController.php:296
 * @route '/laporan-kegiatan/ajukan/{id}'
 */
export const ajukan = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: ajukan.url(args, options),
    method: 'post',
})

ajukan.definition = {
    methods: ["post"],
    url: '/laporan-kegiatan/ajukan/{id}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\LaporanKegiatanController::ajukan
 * @see app/Http/Controllers/LaporanKegiatanController.php:296
 * @route '/laporan-kegiatan/ajukan/{id}'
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
* @see \App\Http\Controllers\LaporanKegiatanController::ajukan
 * @see app/Http/Controllers/LaporanKegiatanController.php:296
 * @route '/laporan-kegiatan/ajukan/{id}'
 */
ajukan.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: ajukan.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\LaporanKegiatanController::ajukan
 * @see app/Http/Controllers/LaporanKegiatanController.php:296
 * @route '/laporan-kegiatan/ajukan/{id}'
 */
    const ajukanForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: ajukan.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\LaporanKegiatanController::ajukan
 * @see app/Http/Controllers/LaporanKegiatanController.php:296
 * @route '/laporan-kegiatan/ajukan/{id}'
 */
        ajukanForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: ajukan.url(args, options),
            method: 'post',
        })
    
    ajukan.form = ajukanForm
const laporan = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
detail: Object.assign(detail, detail),
edit: Object.assign(edit, edit),
download: Object.assign(download, download),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
ajukan: Object.assign(ajukan, ajukan),
}

export default laporan