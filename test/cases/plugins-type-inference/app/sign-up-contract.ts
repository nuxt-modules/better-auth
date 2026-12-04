import { useSignUp } from '../../../../src/runtime/app/composables/useSignUp'

const { execute: signUp } = useSignUp('email')
void signUp({ email: 'a@b.c', password: 'password', name: 'n', tenantCode: 't', internalCode: 'x' })
void signUp({ email: 'a@b.c', password: 'password', name: 'n', tenantCode: 't' })
// @ts-expect-error Required additional fields must be provided.
void signUp({ email: 'a@b.c', password: 'password', name: 'n' })
// @ts-expect-error Custom input:false fields cannot be written.
void signUp({ email: 'a@b.c', password: 'password', name: 'n', tenantCode: 't', readOnlyCode: 'x' })
