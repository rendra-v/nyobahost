import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\PuskakaController::updateStatusProgramKerja
 * @see app/Http/Controllers/PuskakaController.php:17
 * @route '/program-kerja/{id}/update-status'
 */
export const updateStatusProgramKerja = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateStatusProgramKerja.url(args, options),
    method: 'post',
})

updateStatusProgramKerja.definition = {
    methods: ["post"],
    url: '/program-kerja/{id}/update-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PuskakaController::updateStatusProgramKerja
 * @see app/Http/Controllers/PuskakaController.php:17
 * @route '/program-kerja/{id}/update-status'
 */
updateStatusProgramKerja.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return updateStatusProgramKerja.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PuskakaController::updateStatusProgramKerja
 * @see app/Http/Controllers/PuskakaController.php:17
 * @route '/program-kerja/{id}/update-status'
 */
updateStatusProgramKerja.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateStatusProgramKerja.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\PuskakaController::updateStatusProgramKerja
 * @see app/Http/Controllers/PuskakaController.php:17
 * @route '/program-kerja/{id}/update-status'
 */
    const updateStatusProgramKerjaForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateStatusProgramKerja.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PuskakaController::updateStatusProgramKerja
 * @see app/Http/Controllers/PuskakaController.php:17
 * @route '/program-kerja/{id}/update-status'
 */
        updateStatusProgramKerjaForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateStatusProgramKerja.url(args, options),
            method: 'post',
        })
    
    updateStatusProgramKerja.form = updateStatusProgramKerjaForm
/**
* @see \App\Http\Controllers\PuskakaController::updateStatusPengajuanKegiatan
 * @see app/Http/Controllers/PuskakaController.php:88
 * @route '/pengajuan-kegiatan/{id}/update-status'
 */
export const updateStatusPengajuanKegiatan = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateStatusPengajuanKegiatan.url(args, options),
    method: 'post',
})

updateStatusPengajuanKegiatan.definition = {
    methods: ["post"],
    url: '/pengajuan-kegiatan/{id}/update-status',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\PuskakaController::updateStatusPengajuanKegiatan
 * @see app/Http/Controllers/PuskakaController.php:88
 * @route '/pengajuan-kegiatan/{id}/update-status'
 */
updateStatusPengajuanKegiatan.url = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions) => {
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

    return updateStatusPengajuanKegiatan.definition.url
            .replace('{id}', parsedArgs.id.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\PuskakaController::updateStatusPengajuanKegiatan
 * @see app/Http/Controllers/PuskakaController.php:88
 * @route '/pengajuan-kegiatan/{id}/update-status'
 */
updateStatusPengajuanKegiatan.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: updateStatusPengajuanKegiatan.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\PuskakaController::updateStatusPengajuanKegiatan
 * @see app/Http/Controllers/PuskakaController.php:88
 * @route '/pengajuan-kegiatan/{id}/update-status'
 */
    const updateStatusPengajuanKegiatanForm = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: updateStatusPengajuanKegiatan.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\PuskakaController::updateStatusPengajuanKegiatan
 * @see app/Http/Controllers/PuskakaController.php:88
 * @route '/pengajuan-kegiatan/{id}/update-status'
 */
        updateStatusPengajuanKegiatanForm.post = (args: { id: string | number } | [id: string | number ] | string | number, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: updateStatusPengajuanKegiatan.url(args, options),
            method: 'post',
        })
    
    updateStatusPengajuanKegiatan.form = updateStatusPengajuanKegiatanForm
const PuskakaController = { updateStatusProgramKerja, updateStatusPengajuanKegiatan }

export default PuskakaController