import { computed } from 'vue'
import { useAuthStore } from '@/store/auth'

export function useRole() {
  const auth = useAuthStore()

  const isOwner = computed(() => auth.role === 'owner')
  const isAccountant = computed(() => auth.role === 'accountant')
  const isInitiator = computed(() => auth.role === 'initiator')

  const canApprove = (payment) => isOwner.value && payment.status === 'new'
  const canPay = (payment) => isAccountant.value && payment.status === 'approved'
  const canDelete = (payment) =>
    (isOwner.value && payment.status !== 'paid') ||
    (payment.authorId === auth.user?.id && payment.status === 'new')

  return { isOwner, isAccountant, isInitiator, canApprove, canPay, canDelete }
}
