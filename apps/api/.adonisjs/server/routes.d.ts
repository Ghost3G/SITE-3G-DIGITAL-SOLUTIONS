import '@adonisjs/core/types/http'

type ParamValue = string | number | bigint | boolean

export type ScannedRoutes = {
  ALL: {
    'health': { paramsTuple?: []; params?: {} }
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'profile.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'billing.dashboard.stats': { paramsTuple?: []; params?: {} }
    'billing.company_settings.show': { paramsTuple?: []; params?: {} }
    'billing.company_settings.update': { paramsTuple?: []; params?: {} }
    'billing.documents.issue': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.documents.cancel': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.documents.convert': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.clients.index': { paramsTuple?: []; params?: {} }
    'billing.clients.store': { paramsTuple?: []; params?: {} }
    'billing.clients.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.clients.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.clients.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.documents.index': { paramsTuple?: []; params?: {} }
    'billing.documents.store': { paramsTuple?: []; params?: {} }
    'billing.documents.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.documents.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.documents.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.taxes.index': { paramsTuple?: []; params?: {} }
    'billing.taxes.store': { paramsTuple?: []; params?: {} }
    'billing.taxes.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.taxes.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.taxes.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.products.index': { paramsTuple?: []; params?: {} }
    'billing.products.store': { paramsTuple?: []; params?: {} }
    'billing.products.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.products.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.products.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.payments.index': { paramsTuple?: []; params?: {} }
    'billing.payments.store': { paramsTuple?: []; params?: {} }
    'billing.payments.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.payments.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.payments.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  GET: {
    'health': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'billing.dashboard.stats': { paramsTuple?: []; params?: {} }
    'billing.company_settings.show': { paramsTuple?: []; params?: {} }
    'billing.clients.index': { paramsTuple?: []; params?: {} }
    'billing.clients.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.documents.index': { paramsTuple?: []; params?: {} }
    'billing.documents.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.taxes.index': { paramsTuple?: []; params?: {} }
    'billing.taxes.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.products.index': { paramsTuple?: []; params?: {} }
    'billing.products.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.payments.index': { paramsTuple?: []; params?: {} }
    'billing.payments.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  HEAD: {
    'health': { paramsTuple?: []; params?: {} }
    'profile.profile.show': { paramsTuple?: []; params?: {} }
    'billing.dashboard.stats': { paramsTuple?: []; params?: {} }
    'billing.company_settings.show': { paramsTuple?: []; params?: {} }
    'billing.clients.index': { paramsTuple?: []; params?: {} }
    'billing.clients.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.documents.index': { paramsTuple?: []; params?: {} }
    'billing.documents.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.taxes.index': { paramsTuple?: []; params?: {} }
    'billing.taxes.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.products.index': { paramsTuple?: []; params?: {} }
    'billing.products.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.payments.index': { paramsTuple?: []; params?: {} }
    'billing.payments.show': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  POST: {
    'auth.new_account.store': { paramsTuple?: []; params?: {} }
    'auth.access_tokens.store': { paramsTuple?: []; params?: {} }
    'profile.access_tokens.destroy': { paramsTuple?: []; params?: {} }
    'billing.documents.issue': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.documents.cancel': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.documents.convert': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.clients.store': { paramsTuple?: []; params?: {} }
    'billing.documents.store': { paramsTuple?: []; params?: {} }
    'billing.taxes.store': { paramsTuple?: []; params?: {} }
    'billing.products.store': { paramsTuple?: []; params?: {} }
    'billing.payments.store': { paramsTuple?: []; params?: {} }
  }
  PUT: {
    'billing.company_settings.update': { paramsTuple?: []; params?: {} }
    'billing.clients.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.documents.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.taxes.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.products.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.payments.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  PATCH: {
    'billing.clients.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.documents.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.taxes.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.products.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.payments.update': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
  DELETE: {
    'billing.clients.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.documents.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.taxes.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.products.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
    'billing.payments.destroy': { paramsTuple: [ParamValue]; params: {'id': ParamValue} }
  }
}
declare module '@adonisjs/core/types/http' {
  export interface RoutesList extends ScannedRoutes {}
}