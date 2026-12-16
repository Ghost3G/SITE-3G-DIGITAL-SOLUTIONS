/* eslint-disable prettier/prettier */
import type { routes } from './index.ts'

export interface ApiDefinition {
  health: typeof routes['health']
  auth: {
    newAccount: {
      store: typeof routes['auth.new_account.store']
    }
    accessTokens: {
      store: typeof routes['auth.access_tokens.store']
    }
  }
  profile: {
    profile: {
      show: typeof routes['profile.profile.show']
    }
    accessTokens: {
      destroy: typeof routes['profile.access_tokens.destroy']
    }
  }
  billing: {
    dashboard: {
      stats: typeof routes['billing.dashboard.stats']
    }
    companySettings: {
      show: typeof routes['billing.company_settings.show']
      update: typeof routes['billing.company_settings.update']
    }
    documents: {
      issue: typeof routes['billing.documents.issue']
      cancel: typeof routes['billing.documents.cancel']
      convert: typeof routes['billing.documents.convert']
      index: typeof routes['billing.documents.index']
      store: typeof routes['billing.documents.store']
      show: typeof routes['billing.documents.show']
      update: typeof routes['billing.documents.update']
      destroy: typeof routes['billing.documents.destroy']
    }
    clients: {
      index: typeof routes['billing.clients.index']
      store: typeof routes['billing.clients.store']
      show: typeof routes['billing.clients.show']
      update: typeof routes['billing.clients.update']
      destroy: typeof routes['billing.clients.destroy']
    }
    taxes: {
      index: typeof routes['billing.taxes.index']
      store: typeof routes['billing.taxes.store']
      show: typeof routes['billing.taxes.show']
      update: typeof routes['billing.taxes.update']
      destroy: typeof routes['billing.taxes.destroy']
    }
    products: {
      index: typeof routes['billing.products.index']
      store: typeof routes['billing.products.store']
      show: typeof routes['billing.products.show']
      update: typeof routes['billing.products.update']
      destroy: typeof routes['billing.products.destroy']
    }
    payments: {
      index: typeof routes['billing.payments.index']
      store: typeof routes['billing.payments.store']
      show: typeof routes['billing.payments.show']
      update: typeof routes['billing.payments.update']
      destroy: typeof routes['billing.payments.destroy']
    }
  }
}
