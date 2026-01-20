import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\ProfileOrmawaController::edit
 * @see app/Http/Controllers/ProfileOrmawaController.php:17
 * @route '/profil/edit'
 */
export const edit = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/profil/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ProfileOrmawaController::edit
 * @see app/Http/Controllers/ProfileOrmawaController.php:17
 * @route '/profil/edit'
 */
edit.url = (options?: RouteQueryOptions) => {
    return edit.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProfileOrmawaController::edit
 * @see app/Http/Controllers/ProfileOrmawaController.php:17
 * @route '/profil/edit'
 */
edit.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ProfileOrmawaController::edit
 * @see app/Http/Controllers/ProfileOrmawaController.php:17
 * @route '/profil/edit'
 */
edit.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ProfileOrmawaController::edit
 * @see app/Http/Controllers/ProfileOrmawaController.php:17
 * @route '/profil/edit'
 */
    const editForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ProfileOrmawaController::edit
 * @see app/Http/Controllers/ProfileOrmawaController.php:17
 * @route '/profil/edit'
 */
        editForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ProfileOrmawaController::edit
 * @see app/Http/Controllers/ProfileOrmawaController.php:17
 * @route '/profil/edit'
 */
        editForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\ProfileOrmawaController::update
 * @see app/Http/Controllers/ProfileOrmawaController.php:36
 * @route '/profil/update'
 */
export const update = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

update.definition = {
    methods: ["post"],
    url: '/profil/update',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ProfileOrmawaController::update
 * @see app/Http/Controllers/ProfileOrmawaController.php:36
 * @route '/profil/update'
 */
update.url = (options?: RouteQueryOptions) => {
    return update.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ProfileOrmawaController::update
 * @see app/Http/Controllers/ProfileOrmawaController.php:36
 * @route '/profil/update'
 */
update.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\ProfileOrmawaController::update
 * @see app/Http/Controllers/ProfileOrmawaController.php:36
 * @route '/profil/update'
 */
    const updateForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ProfileOrmawaController::update
 * @see app/Http/Controllers/ProfileOrmawaController.php:36
 * @route '/profil/update'
 */
        updateForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(options),
            method: 'post',
        })
    
    update.form = updateForm
const ormawa = {
    edit: Object.assign(edit, edit),
update: Object.assign(update, update),
}

export default ormawa