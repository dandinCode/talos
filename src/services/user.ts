import type { AxiosResponse } from 'axios'
import { api } from './http/api'
import type { AuthResponse, LoginResponse, User } from '../types/types'

function isUserPayload(data: unknown): data is User {
  if (!data || typeof data !== 'object') return false
  const user = data as User
  return typeof user.id === 'number' || typeof user.email === 'string' || typeof user.sub === 'number'
}

export async function createUser(name: string, email: string, password: string) {
  const res: AxiosResponse<AuthResponse> = await api.post('/auth/register', {
    name,
    email,
    password,
  })

  return res.data
}

export async function login(email: string, password: string) {
  const res: AxiosResponse<LoginResponse> = await api.post('/auth/login', {
    email,
    password,
  })

  return res.data
}

export async function updateUser(data: { name: string }) {
  const res = await api.put('/users/me', data)
  return res.data
}

export async function checkAuth() {
  try {
    const res = await api.get('/auth/me')
    return isUserPayload(res.data)
  } catch {
    return false
  }
}

export async function getUser() {
  try {
    const res = await api.get('/auth/me')
    return isUserPayload(res.data) ? res.data : false
  } catch {
    return false
  }
}

export async function logout() {
  await api.post('/auth/logout')
}
