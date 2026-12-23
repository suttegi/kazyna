export const roles = {
  owner: 'владелец',
  accountant: 'бухгалтер',
  initiator: 'инициатор',
}

export const statuses = {
  new: { label: 'новая', color: 'blue' },
  approved: { label: 'одобрена', color: 'orange' },
  rejected: { label: 'отклонена', color: 'red' },
  paid: { label: 'оплачена', color: 'green' },
}

export const types = {
  expense: 'расход',
  income: 'приход',
}

export const categories = [
  'офис',
  'зарплата',
  'закуп',
  'транспорт',
  'маркетинг',
  'продажи',
  'другое',
]

const toOptions = (dict) =>
  Object.entries(dict).map(([value, item]) => ({ value, label: item.label || item }))

export function useLabels() {
  const roleOptions = toOptions(roles)
  const statusOptions = toOptions(statuses)
  const categoryOptions = categories.map((item) => ({ value: item, label: item }))

  return { roles, statuses, types, roleOptions, statusOptions, categoryOptions }
}
