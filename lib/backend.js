'use strict'

const host = process.env.BACKEND_HOST || 'localhost'
const port = process.env.BACKEND_PORT || 8080
const protocol = process.env.BACKEND_PROTOCOL || 'http'
const baseUrl = `${protocol}://${host}:${port}`

const request = async (path, options = {}) => {
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 3000)

  try {
    const res = await fetch(`${baseUrl}${path}`, {
      ...options,
      signal: controller.signal,
    })
    if (!res.ok) throw new Error(`Backend: ${res.status} ${res.statusText}`)
    return await res.json()
  } finally {
    clearTimeout(timeout)
  }
}

exports.household = (id) => request(`/partner/${id}/haushalt`)
exports.contracts = (id) => request(`/vertraege?partnerId=${id}`)
exports.proposals = (id) => request(`/antraege?partnerId=${id}`)
exports.offers = (id) => request(`/angebote?partnerId=${id}`)
exports.offer = (id) => request(`/angebot/${id}`)
exports.copyOffer = (id) => request(`/angebot/${id}`, { method: 'POST' })
exports.createOffer = (offer) => request('/angebot/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: offer,
})
exports.offerCalculation = (offer) => request('/angebot/kraftfahrt/berechnen', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: offer,
})
exports.partner = (id) => request(`/partner/${id}`)
exports.contacts = (id) => request(`/partner/${id}/kontakt`)
exports.contract = (id) => request(`/vertrag/${id}`)
exports.findPartner = (query) => request(`/partners?q=${query}`)
exports.offerAllocation = async (id) => {
  const partner = await request(`/partner/${id}`)
  partner.zahlungsweise = [
    { id: 1, name: 'jährlich' },
    { id: 2, name: 'halbjährlich' },
    { id: 3, name: 'vierteljährlich' },
    { id: 4, name: 'monatlich' }
  ]
  return partner
}
exports.jobs = (str) => request(`/berufe?q=${str}`)
