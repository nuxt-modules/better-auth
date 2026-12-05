import { defineServerAuth } from '@nuxtjs/better-auth/config'
import { sessionHookAfter } from '#server/utils/hooks'

export default defineServerAuth(({ db: _db }) => {
  type _DbSelect = typeof _db.select

  return {
    emailAndPassword: {
      enabled: true,
    },
    user: {
      additionalFields: {
        tenantCode: { type: 'string', required: true },
        internalCode: { type: 'string', required: false },
        readOnlyCode: { type: 'string', input: false },
      },
    },
    databaseHooks: {
      session: {
        create: {
          async after() {
            await sessionHookAfter()
          },
        },
      },
    },
  }
})
