import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
 * @see routes/web.php:454
 * @route '/program-kerja/indexPuskaka'
 */
export const indexPuskaka = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: indexPuskaka.url(options),
    method: 'get',
})

indexPuskaka.definition = {
    methods: ["get","head"],
    url: '/program-kerja/indexPuskaka',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:454
 * @route '/program-kerja/indexPuskaka'
 */
indexPuskaka.url = (options?: RouteQueryOptions) => {
    return indexPuskaka.definition.url + queryParams(options)
}

/**
 * @see routes/web.php:454
 * @route '/program-kerja/indexPuskaka'
 */
indexPuskaka.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: indexPuskaka.url(options),
    method: 'get',
})
/**
 * @see routes/web.php:454
 * @route '/program-kerja/indexPuskaka'
 */
indexPuskaka.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: indexPuskaka.url(options),
    method: 'head',
})

    /**
 * @see routes/web.php:454
 * @route '/program-kerja/indexPuskaka'
 */
    const indexPuskakaForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: indexPuskaka.url(options),
        method: 'get',
    })

            /**
 * @see routes/web.php:454
 * @route '/program-kerja/indexPuskaka'
 */
        indexPuskakaForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: indexPuskaka.url(options),
            method: 'get',
        })
            /**
 * @see routes/web.php:454
 * @route '/program-kerja/indexPuskaka'
 */
        indexPuskakaForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: indexPuskaka.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    indexPuskaka.form = indexPuskakaForm
/**
 * @see routes/web.php:482
 * @route '/program-kerja/{id}/detail-puskaka'
 */
export const detailPuskaka = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: detailPuskaka.url(args, options),
    method: 'get',
})

detailPuskaka.definition = {
    methods: ["get","head"],
    url: '/program-kerja/{id}/detail-puskaka',
} satisfies RouteDefinition<["get","head"]>

/**
 * @see routes/web.php:482
 * @route '/program-kerja/{id}/detail-puskaka'
 */
detailPuskaka.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return detailPuskaka.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
 * @see routes/web.php:482
 * @route '/program-kerja/{id}/detail-puskaka'
 */
detailPuskaka.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: detailPuskaka.url(args, options),
    method: 'get',
})
/**
 * @see routes/web.php:482
 * @route '/program-kerja/{id}/detail-puskaka'
 */
detailPuskaka.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: detailPuskaka.url(args, options),
    method: 'head',
})

    /**
 * @see routes/web.php:482
 * @route '/program-kerja/{id}/detail-puskaka'
 */
    const detailPuskakaForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: detailPuskaka.url(args, options),
        method: 'get',
    })

            /**
 * @see routes/web.php:482
 * @route '/program-kerja/{id}/detail-puskaka'
 */
        detailPuskakaForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: detailPuskaka.url(args, options),
            method: 'get',
        })
            /**
 * @see routes/web.php:482
 * @route '/program-kerja/{id}/detail-puskaka'
 */
        detailPuskakaForm.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: detailPuskaka.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    detailPuskaka.form = detailPuskakaForm
/**
* @see \App\Http\Controllers\PuskakaController::updateStatus
 * @see app/Http/Controllers/PuskakaController.php:17
 * @route '/program-kerja/{id}/update-status'
 */
export const updateStatus = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateStatus.url(args, options),
    method: 'post',
})

updateStatus.definition = {
    methods: ["post"],
    url: '/program-kerja/{id}/update-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PuskakaController::updateStatus
 * @see app/Http/Controllers/PuskakaController.php:17
 * @route '/program-kerja/{id}/update-status'
 */
updateStatus.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return updateStatus.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PuskakaController::updateStatus
 * @see app/Http/Controllers/PuskakaController.php:17
 * @route '/program-kerja/{id}/update-status'
 */
updateStatus.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateStatus.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\PuskakaController::updateStatus
 * @see app/Http/Controllers/PuskakaController.php:17
 * @route '/program-kerja/{id}/update-status'
 */
    const updateStatusForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateStatus.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PuskakaController::updateStatus
 * @see app/Http/Controllers/PuskakaController.php:17
 * @route '/program-kerja/{id}/update-status'
 */
        updateStatusForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateStatus.url(args, options),
            method: 'post',
        })
    
    updateStatus.form = updateStatusForm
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
* @see \App\Http\Controllers\ProgramKerjaController::tambah
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
export const tambah = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tambah.url(options),
    method: 'get',
})

tambah.definition = {
    methods: ["get","head"],
    url: '/program-kerja/tambah',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ProgramKerjaController::tambah
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
tambah.url = (options?: RouteQueryOptions) => {
    return tambah.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProgramKerjaController::tambah
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
tambah.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: tambah.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ProgramKerjaController::tambah
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
tambah.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: tambah.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ProgramKerjaController::tambah
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
    const tambahForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: tambah.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ProgramKerjaController::tambah
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
        tambahForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tambah.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ProgramKerjaController::tambah
 * @see app/Http/Controllers/ProgramKerjaController.php:23
 * @route '/program-kerja/tambah'
 */
        tambahForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: tambah.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    tambah.form = tambahForm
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
* @see \App\Http\Controllers\ProgramKerjaController::detail
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
 */
export const detail = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: detail.url(args, options),
    method: 'get',
})

detail.definition = {
    methods: ["get","head"],
    url: '/program-kerja/detail/{id}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ProgramKerjaController::detail
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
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
* @see \App\Http\Controllers\ProgramKerjaController::detail
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
 */
detail.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: detail.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ProgramKerjaController::detail
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
 */
detail.head = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: detail.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ProgramKerjaController::detail
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
 */
    const detailForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: detail.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ProgramKerjaController::detail
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
 */
        detailForm.get = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: detail.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ProgramKerjaController::detail
 * @see app/Http/Controllers/ProgramKerjaController.php:64
 * @route '/program-kerja/detail/{id}'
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
const programKerja = {
    indexPuskaka: Object.assign(indexPuskaka, indexPuskaka),
detailPuskaka: Object.assign(detailPuskaka, detailPuskaka),
updateStatus: Object.assign(updateStatus, updateStatus),
index: Object.assign(index, index),
tambah: Object.assign(tambah, tambah),
store: Object.assign(store, store),
detail: Object.assign(detail, detail),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
ajukan: Object.assign(ajukan, ajukan),
destroy: Object.assign(destroy, destroy),
}

export default programKerja