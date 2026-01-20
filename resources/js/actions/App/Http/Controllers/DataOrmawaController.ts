import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\DataOrmawaController::resetAkun
 * @see app/Http/Controllers/DataOrmawaController.php:22
 * @route '/ormawa/reset-akun/{userId}'
 */
export const resetAkun = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resetAkun.url(args, options),
    method: 'post',
})

resetAkun.definition = {
    methods: ["post"],
    url: '/ormawa/reset-akun/{userId}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\DataOrmawaController::resetAkun
 * @see app/Http/Controllers/DataOrmawaController.php:22
 * @route '/ormawa/reset-akun/{userId}'
 */
resetAkun.url = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { userId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    userId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        userId: args.userId,
                }

    return resetAkun.definition.url
            .replace('{userId}', parsedArgs.userId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\DataOrmawaController::resetAkun
 * @see app/Http/Controllers/DataOrmawaController.php:22
 * @route '/ormawa/reset-akun/{userId}'
 */
resetAkun.post = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: resetAkun.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\DataOrmawaController::resetAkun
 * @see app/Http/Controllers/DataOrmawaController.php:22
 * @route '/ormawa/reset-akun/{userId}'
 */
    const resetAkunForm = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: resetAkun.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\DataOrmawaController::resetAkun
 * @see app/Http/Controllers/DataOrmawaController.php:22
 * @route '/ormawa/reset-akun/{userId}'
 */
        resetAkunForm.post = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: resetAkun.url(args, options),
            method: 'post',
        })
    
    resetAkun.form = resetAkunForm
/**
* @see \App\Http\Controllers\DataOrmawaController::toggleStatus
 * @see app/Http/Controllers/DataOrmawaController.php:165
 * @route '/ormawa/toggle-status/{userId}'
 */
export const toggleStatus = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: toggleStatus.url(args, options),
    method: 'post',
})

toggleStatus.definition = {
    methods: ["post"],
    url: '/ormawa/toggle-status/{userId}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\DataOrmawaController::toggleStatus
 * @see app/Http/Controllers/DataOrmawaController.php:165
 * @route '/ormawa/toggle-status/{userId}'
 */
toggleStatus.url = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { userId: args }
    }

    
    if (Array.isArray(args)) {
        args = {
                    userId: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        userId: args.userId,
                }

    return toggleStatus.definition.url
            .replace('{userId}', parsedArgs.userId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\DataOrmawaController::toggleStatus
 * @see app/Http/Controllers/DataOrmawaController.php:165
 * @route '/ormawa/toggle-status/{userId}'
 */
toggleStatus.post = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: toggleStatus.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\DataOrmawaController::toggleStatus
 * @see app/Http/Controllers/DataOrmawaController.php:165
 * @route '/ormawa/toggle-status/{userId}'
 */
    const toggleStatusForm = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: toggleStatus.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\DataOrmawaController::toggleStatus
 * @see app/Http/Controllers/DataOrmawaController.php:165
 * @route '/ormawa/toggle-status/{userId}'
 */
        toggleStatusForm.post = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: toggleStatus.url(args, options),
            method: 'post',
        })
    
    toggleStatus.form = toggleStatusForm
const DataOrmawaController = { resetAkun, toggleStatus }

export default DataOrmawaController