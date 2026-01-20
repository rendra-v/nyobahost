import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\PuskakaController::updateStatus
 * @see app/Http/Controllers/PuskakaController.php:88
 * @route '/pengajuan-kegiatan/{id}/update-status'
 */
export const updateStatus = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateStatus.url(args, options),
    method: 'post',
})

updateStatus.definition = {
    methods: ["post"],
    url: '/pengajuan-kegiatan/{id}/update-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PuskakaController::updateStatus
 * @see app/Http/Controllers/PuskakaController.php:88
 * @route '/pengajuan-kegiatan/{id}/update-status'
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
 * @see app/Http/Controllers/PuskakaController.php:88
 * @route '/pengajuan-kegiatan/{id}/update-status'
 */
updateStatus.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateStatus.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\PuskakaController::updateStatus
 * @see app/Http/Controllers/PuskakaController.php:88
 * @route '/pengajuan-kegiatan/{id}/update-status'
 */
    const updateStatusForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateStatus.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PuskakaController::updateStatus
 * @see app/Http/Controllers/PuskakaController.php:88
 * @route '/pengajuan-kegiatan/{id}/update-status'
 */
        updateStatusForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateStatus.url(args, options),
            method: 'post',
        })
    
    updateStatus.form = updateStatusForm
const pengajuanKegiatan = {
    updateStatus: Object.assign(updateStatus, updateStatus),
}

export default pengajuanKegiatan