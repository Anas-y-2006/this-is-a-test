export type Role = 'admin' | 'editor' | 'user'

export const ROLES = {
  ADMIN: 'admin' as Role,
  EDITOR: 'editor' as Role,
  USER: 'user' as Role,
}
export type AuthUser = {
  id: string
  name: string
  role: Role
  email: string
  verified: boolean
  avatarUrl: string
  permissions: Array<string>
}
