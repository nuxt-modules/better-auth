import { genericOAuth } from 'better-auth/plugins/generic-oauth'
import { defineServerAuth } from '../../../../src/runtime/config'

export const socialProviders = {
  github: { clientId: 'test', clientSecret: 'test' },
  google: { clientId: 'test', clientSecret: 'test' },
} as const

export default defineServerAuth({
  emailAndPassword: { enabled: true },
  socialProviders,
  plugins: [
    genericOAuth({ config: [{ providerId: 'sso', clientId: 'test', authorizationUrl: 'https://sso.test/authorize', tokenUrl: 'https://sso.test/token' }] }),
  ],
})
