const BASE_URL = 'https://www.cheapshark.com/api/1.0'

// Obtiene el catálogo de tiendas activas (Steam, GOG, Epic, Humble, etc.)
export async function obtenerTiendas() {
  const respuesta = await fetch(`${BASE_URL}/stores`)
  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status} al obtener tiendas.`)
  }
  const datos = await respuesta.json()
  return datos.filter(t => Number(t.isActive) === 1)
}

// Obtiene ofertas activas de PC con filtros dinámicos
export async function obtenerOfertas({
  titulo = '',
  storeID = '',
  upperPrice = '50',
  sortBy = 'DealRating',
  pageSize = 18
} = {}) {
  const params = new URLSearchParams({
    onSale: '1',
    sortBy,
    pageSize: String(pageSize)
  })

  if (titulo.trim()) params.set('title', titulo.trim())
  if (storeID) params.set('storeID', storeID)
  if (upperPrice && upperPrice !== '50') params.set('upperPrice', upperPrice)

  const respuesta = await fetch(`${BASE_URL}/deals?${params.toString()}`)

  if (respuesta.status === 429) {
    throw new Error('Límite temporal de peticiones alcanzado en CheapShark. Espera unos segundos e intenta de nuevo.')
  }
  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status} al consultar ofertas.`)
  }

  return await respuesta.json()
}

// Construye el enlace oficial de redirección hacia la tienda
export function urlOferta(dealID) {
  return `https://www.cheapshark.com/redirect?dealID=${encodeURIComponent(dealID)}`
}