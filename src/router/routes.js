const routes = [
  {
    path: '/',
    component: () => import('@/views/MainLayout.vue'),
    meta: { auth: true },
    redirect: '/payments',
    children: [
      {
        path: 'payments',
        name: 'payments',
        component: () => import('@/views/PaymentsView.vue'),
      },
      {
        path: 'payments/new',
        name: 'payment-new',
        component: () => import('@/views/PaymentCreateView.vue'),
        meta: { roles: ['initiator'] },
      },
      {
        path: 'payments/:id',
        name: 'payment',
        component: () => import('@/views/PaymentView.vue'),
        props: true,
      },
      {
        path: 'cash',
        name: 'cash',
        component: () => import('@/views/CashView.vue'),
        meta: { roles: ['owner', 'accountant'] },
      },
      {
        path: 'users',
        name: 'users',
        component: () => import('@/views/UsersView.vue'),
        meta: { roles: ['owner'] },
      },
    ],
  },
  {
    path: '/login',
    name: 'login',
    component: () => import('@/views/LoginView.vue'),
    meta: { guest: true },
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('@/views/RegisterView.vue'),
    meta: { guest: true },
  },

  // Always leave this as last one
  {
    path: '/:catchAll(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
  },
]

export default routes
