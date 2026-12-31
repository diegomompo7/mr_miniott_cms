import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'
import { createRouter, createWebHistory } from 'vue-router'
import App from '@/App.vue'
import { routes } from '@/router'

async function mountAt(path: string) {
  const router = createRouter({ history: createWebHistory(), routes })
  router.push(path)
  await router.isReady()
  const wrapper = mount(App, { global: { plugins: [router] } })
  return { router, wrapper }
}

describe('router', () => {
  it('redirects the root to the video list', async () => {
    const { router, wrapper } = await mountAt('/')

    expect(router.currentRoute.value.path).toBe('/admin')
    expect(wrapper.find('h1').text()).toBe('Vídeos')
  })

  it('shows the login page', async () => {
    const { wrapper } = await mountAt('/login')

    expect(wrapper.find('h1').text()).toBe('Iniciar sesión')
  })

  it('shows the video list page', async () => {
    const { wrapper } = await mountAt('/admin')

    expect(wrapper.find('h1').text()).toBe('Vídeos')
  })

  it('shows a not found page with a link back for unknown paths', async () => {
    const { router, wrapper } = await mountAt('/does-not-exist')

    expect(router.currentRoute.value.name).toBe('not-found')
    expect(wrapper.find('h1').text()).toBe('Página no encontrada')
    expect(wrapper.find('a').attributes('href')).toBe('/admin')
  })
})
