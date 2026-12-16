/* eslint-disable prettier/prettier */
import type { AdonisEndpoint } from '@tuyau/core/types'
import type { Registry } from './schema.d.ts'
import type { ApiDefinition } from './tree.d.ts'

export type { Route, Path } from './schema.d.ts'

const placeholder: any = {}

const routes = {
  'health': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/health',
    tokens: [[0,"api"],[0,"v1"],[0,"health"]],
    types: placeholder as Registry['health']['types'],
  },
  'auth.new_account.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/signup',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"signup"]],
    types: placeholder as Registry['auth.new_account.store']['types'],
  },
  'auth.access_tokens.store': {
    methods: ["POST"],
    pattern: '/api/v1/auth/login',
    tokens: [[0,"api"],[0,"v1"],[0,"auth"],[0,"login"]],
    types: placeholder as Registry['auth.access_tokens.store']['types'],
  },
  'profile.profile.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/account/profile',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"profile"]],
    types: placeholder as Registry['profile.profile.show']['types'],
  },
  'profile.access_tokens.destroy': {
    methods: ["POST"],
    pattern: '/api/v1/account/logout',
    tokens: [[0,"api"],[0,"v1"],[0,"account"],[0,"logout"]],
    types: placeholder as Registry['profile.access_tokens.destroy']['types'],
  },
  'billing.dashboard.stats': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/dashboard/stats',
    tokens: [[0,"api"],[0,"v1"],[0,"dashboard"],[0,"stats"]],
    types: placeholder as Registry['billing.dashboard.stats']['types'],
  },
  'billing.company_settings.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/company-settings',
    tokens: [[0,"api"],[0,"v1"],[0,"company-settings"]],
    types: placeholder as Registry['billing.company_settings.show']['types'],
  },
  'billing.company_settings.update': {
    methods: ["PUT"],
    pattern: '/api/v1/company-settings',
    tokens: [[0,"api"],[0,"v1"],[0,"company-settings"]],
    types: placeholder as Registry['billing.company_settings.update']['types'],
  },
  'billing.documents.issue': {
    methods: ["POST"],
    pattern: '/api/v1/documents/:id/issue',
    tokens: [[0,"api"],[0,"v1"],[0,"documents"],[1,"id"],[0,"issue"]],
    types: placeholder as Registry['billing.documents.issue']['types'],
  },
  'billing.documents.cancel': {
    methods: ["POST"],
    pattern: '/api/v1/documents/:id/cancel',
    tokens: [[0,"api"],[0,"v1"],[0,"documents"],[1,"id"],[0,"cancel"]],
    types: placeholder as Registry['billing.documents.cancel']['types'],
  },
  'billing.documents.convert': {
    methods: ["POST"],
    pattern: '/api/v1/documents/:id/convert',
    tokens: [[0,"api"],[0,"v1"],[0,"documents"],[1,"id"],[0,"convert"]],
    types: placeholder as Registry['billing.documents.convert']['types'],
  },
  'billing.clients.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/clients',
    tokens: [[0,"api"],[0,"v1"],[0,"clients"]],
    types: placeholder as Registry['billing.clients.index']['types'],
  },
  'billing.clients.store': {
    methods: ["POST"],
    pattern: '/api/v1/clients',
    tokens: [[0,"api"],[0,"v1"],[0,"clients"]],
    types: placeholder as Registry['billing.clients.store']['types'],
  },
  'billing.clients.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/clients/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"clients"],[1,"id"]],
    types: placeholder as Registry['billing.clients.show']['types'],
  },
  'billing.clients.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/clients/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"clients"],[1,"id"]],
    types: placeholder as Registry['billing.clients.update']['types'],
  },
  'billing.clients.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/clients/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"clients"],[1,"id"]],
    types: placeholder as Registry['billing.clients.destroy']['types'],
  },
  'billing.documents.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/documents',
    tokens: [[0,"api"],[0,"v1"],[0,"documents"]],
    types: placeholder as Registry['billing.documents.index']['types'],
  },
  'billing.documents.store': {
    methods: ["POST"],
    pattern: '/api/v1/documents',
    tokens: [[0,"api"],[0,"v1"],[0,"documents"]],
    types: placeholder as Registry['billing.documents.store']['types'],
  },
  'billing.documents.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/documents/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"documents"],[1,"id"]],
    types: placeholder as Registry['billing.documents.show']['types'],
  },
  'billing.documents.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/documents/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"documents"],[1,"id"]],
    types: placeholder as Registry['billing.documents.update']['types'],
  },
  'billing.documents.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/documents/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"documents"],[1,"id"]],
    types: placeholder as Registry['billing.documents.destroy']['types'],
  },
  'billing.taxes.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/taxes',
    tokens: [[0,"api"],[0,"v1"],[0,"taxes"]],
    types: placeholder as Registry['billing.taxes.index']['types'],
  },
  'billing.taxes.store': {
    methods: ["POST"],
    pattern: '/api/v1/taxes',
    tokens: [[0,"api"],[0,"v1"],[0,"taxes"]],
    types: placeholder as Registry['billing.taxes.store']['types'],
  },
  'billing.taxes.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/taxes/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"taxes"],[1,"id"]],
    types: placeholder as Registry['billing.taxes.show']['types'],
  },
  'billing.taxes.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/taxes/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"taxes"],[1,"id"]],
    types: placeholder as Registry['billing.taxes.update']['types'],
  },
  'billing.taxes.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/taxes/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"taxes"],[1,"id"]],
    types: placeholder as Registry['billing.taxes.destroy']['types'],
  },
  'billing.products.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/products',
    tokens: [[0,"api"],[0,"v1"],[0,"products"]],
    types: placeholder as Registry['billing.products.index']['types'],
  },
  'billing.products.store': {
    methods: ["POST"],
    pattern: '/api/v1/products',
    tokens: [[0,"api"],[0,"v1"],[0,"products"]],
    types: placeholder as Registry['billing.products.store']['types'],
  },
  'billing.products.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/products/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"products"],[1,"id"]],
    types: placeholder as Registry['billing.products.show']['types'],
  },
  'billing.products.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/products/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"products"],[1,"id"]],
    types: placeholder as Registry['billing.products.update']['types'],
  },
  'billing.products.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/products/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"products"],[1,"id"]],
    types: placeholder as Registry['billing.products.destroy']['types'],
  },
  'billing.payments.index': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/payments',
    tokens: [[0,"api"],[0,"v1"],[0,"payments"]],
    types: placeholder as Registry['billing.payments.index']['types'],
  },
  'billing.payments.store': {
    methods: ["POST"],
    pattern: '/api/v1/payments',
    tokens: [[0,"api"],[0,"v1"],[0,"payments"]],
    types: placeholder as Registry['billing.payments.store']['types'],
  },
  'billing.payments.show': {
    methods: ["GET","HEAD"],
    pattern: '/api/v1/payments/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"payments"],[1,"id"]],
    types: placeholder as Registry['billing.payments.show']['types'],
  },
  'billing.payments.update': {
    methods: ["PUT","PATCH"],
    pattern: '/api/v1/payments/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"payments"],[1,"id"]],
    types: placeholder as Registry['billing.payments.update']['types'],
  },
  'billing.payments.destroy': {
    methods: ["DELETE"],
    pattern: '/api/v1/payments/:id',
    tokens: [[0,"api"],[0,"v1"],[0,"payments"],[1,"id"]],
    types: placeholder as Registry['billing.payments.destroy']['types'],
  },
} as const satisfies Record<string, AdonisEndpoint>

export { routes }

export const registry = {
  routes,
  $tree: {} as ApiDefinition,
}

declare module '@tuyau/core/types' {
  export interface UserRegistry {
    routes: typeof routes
    $tree: ApiDefinition
  }
}
