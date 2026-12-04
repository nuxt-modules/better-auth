import type { AppAuthClient, AuthUserSignUpFields } from '#nuxt-better-auth'
import type { ActionHandleFor, ActionHandleMap } from '../internal/auth-action-handles'
import { createActionHandles } from '../internal/auth-action-handles'
import { useAuthActionNamespaces } from './useUserSession'

type SignUp = NonNullable<AppAuthClient>['signUp']

type TypedEmailMethod<Method> = Method extends (data: infer Data, ...rest: infer Rest) => Promise<infer Result>
  ? (data: Data & Omit<AuthUserSignUpFields, keyof Data>, ...rest: Rest) => Promise<Result>
  : Method

type SignUpWithAdditionalFields = Omit<SignUp, 'email'> & (SignUp extends { email: infer EmailMethod } ? { email: TypedEmailMethod<EmailMethod> } : unknown)

export function useSignUp<MethodKey extends keyof SignUpWithAdditionalFields>(method: MethodKey): ActionHandleFor<SignUpWithAdditionalFields[MethodKey]> {
  if (method === undefined || method === null)
    throw new TypeError('useSignUp(method) requires a sign-up method key')

  const handles = createActionHandles(() => useAuthActionNamespaces().signUp as SignUpWithAdditionalFields, 'signUp') as ActionHandleMap<SignUpWithAdditionalFields>
  return handles[method] as ActionHandleFor<SignUpWithAdditionalFields[MethodKey]>
}
