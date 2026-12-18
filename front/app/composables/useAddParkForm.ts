// composables/useAddParkForm.ts
import {ref} from 'vue'
import {useNotifications} from '~/composables/useErrorHandler'
import {useCountrySearch} from './useCountrySearch'
import type {AddParkData} from "~/types/parkSearch";


// ============================================================
// 🔥 COMPOSABLE
// ============================================================
export function useAddParkForm() {
    const {handleError, handleSuccess, handleInfo} = useNotifications()
    const {getCodeByName, getCountryName, toCanonicalName} = useCountrySearch()

    const isAddingPark = ref(false)
    const newParkName = ref('')
    const newParkCountry = ref(getCountryName('BR'))
    const newParkCity = ref('')
    const newParkStartDate = ref('')
    const newParkEndDate = ref('')
    const selectedCountryCode = ref('BR')

    const isUpToDate = ref(true)
    const selectedSatellites = ref<string[]>([''])
    const newNumBuffers = ref(11)
    const newBufferDistance = ref(30)

    function resetForm() {
        newParkName.value = ''
        newParkCountry.value = getCountryName('BR')
        newParkCity.value = ''
        newParkStartDate.value = ''
        newParkEndDate.value = ''
        selectedCountryCode.value = 'BR'
        isUpToDate.value = true
        selectedSatellites.value = ['Landsat 8']
        newNumBuffers.value = 11
        newBufferDistance.value = 30
    }

    function startAddPark() {
        isAddingPark.value = true
        resetForm()
    }

    function cancelAddPark() {
        isAddingPark.value = false
        handleInfo(tg('addPark.cancelled'))
    }

    function validateForm(): boolean {
        // Campos obrigatórios
        if (!newParkCity.value || !newParkCountry.value || !newParkName.value) {
            handleError(tg('addPark.errors.requiredFields'))
            return false
        }

        // DATA DE INÍCIO É SEMPRE OBRIGATÓRIA
        if (!newParkStartDate.value) {
            handleError(tg('addPark.errors.startDateRequired'))
            return false
        }

        // Só valida data fim se NÃO estiver mantendo atualizado
        if (!isUpToDate.value && newParkEndDate.value && newParkEndDate.value < newParkStartDate.value) {
            handleError(tg('addPark.errors.endBeforeStart'))
            return false
        }

        return true
    }

    function getFormData(): AddParkData {
        return {
            city: newParkCity.value,
            country: toCanonicalName(newParkCountry.value),
            name: newParkName.value,
            startDate: newParkStartDate.value,
            endDate: isUpToDate.value ? null : newParkEndDate.value, // Só tem fim se for manual
            isUpToDate: isUpToDate.value,
            satellites: selectedSatellites.value,
            numBuffers: newNumBuffers.value,
            bufferDistance: newBufferDistance.value
        }
    }

    function confirmAddPark(): AddParkData | null {
        if (!validateForm()) return null

        const data = getFormData()
        isAddingPark.value = false
        handleSuccess(tg('addPark.submitting', {name: newParkName.value}))

        return data
    }

    function selectCountry(countryName: string) {
        const code = getCodeByName(countryName)
        if (code) {
            selectedCountryCode.value = code
            newParkCity.value = ''
        }
    }

    return {
        // States
        isAddingPark,
        newParkName,
        newParkCountry,
        newParkCity,
        newParkStartDate,
        newParkEndDate,
        selectedCountryCode,
        isUpToDate,
        selectedSatellites,
        newNumBuffers,
        newBufferDistance,

        // Methods
        startAddPark,
        cancelAddPark,
        confirmAddPark,
        selectCountry,
        validateForm,
        getFormData,
        resetForm
    }
}