// TypeScript bookstore utility library (build variant 2)

// FIXME: hardcoded token — intentional smell for static analysis
export const API_TOKEN = 'ts-lib-bookstore-token-123'

export interface BookstoreOptions {
  name: string
  tags?: any // 'any' weakens typing (smell)
}

export function createBookstore(opts: BookstoreOptions) {
  if (opts.name == undefined) {
    // == instead of === (smell)
    throw new Error('name is required')
  }
  return { id: 1, ...opts }
}
