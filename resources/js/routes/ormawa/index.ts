import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\DataOrmawaController::reset
 * @see app/Http/Controllers/DataOrmawaController.php:22
 * @route '/ormawa/reset-akun/{userId}'
 */
export const reset = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reset.url(args, options),
    method: 'post',
})

reset.definition = {
    methods: ["post"],
    url: '/ormawa/reset-akun/{userId}',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\DataOrmawaController::reset
 * @see app/Http/Controllers/DataOrmawaController.php:22
 * @route '/ormawa/reset-akun/{userId}'
 */
reset.url = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return reset.definition.url
            .replace('{userId}', parsedArgs.userId.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\DataOrmawaController::reset
 * @see app/Http/Controllers/DataOrmawaController.php:22
 * @route '/ormawa/reset-akun/{userId}'
 */
reset.post = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reset.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\DataOrmawaController::reset
 * @see app/Http/Controllers/DataOrmawaController.php:22
 * @route '/ormawa/reset-akun/{userId}'
 */
    const resetForm = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reset.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\DataOrmawaController::reset
 * @see app/Http/Controllers/DataOrmawaController.php:22
 * @route '/ormawa/reset-akun/{userId}'
 */
        resetForm.post = (args: { userId: string | number } | [userId: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reset.url(args, options),
            method: 'post',
        })
    
    reset.form = resetForm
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
const ormawa = {
    reset: Object.assign(reset, reset),
toggleStatus: Object.assign(toggleStatus, toggleStatus),
}

export default ormawa