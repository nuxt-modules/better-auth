import type { AuthUserSignUpFields } from '#nuxt-better-auth'
import { expectTypeOf } from 'vitest'

type SignUpFields = { [Key in keyof AuthUserSignUpFields]: AuthUserSignUpFields[Key] }

expectTypeOf<SignUpFields>().toEqualTypeOf<{
  tenantCode: string
  internalCode?: string | null
}>()
