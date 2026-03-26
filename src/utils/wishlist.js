// Small wishlist helper using localStorage
const KEY = 'cakozy_wishlist_v1'

export function getWishlist() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) {
    return []
  }
}

export function saveWishlist(items) {
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch (e) {
    // ignore
  }
}

export function addToWishlist(item) {
  const list = getWishlist()
  const exists = list.find((i) => i.id === item.id)
  if (exists) return list
  const toAdd = {
    id: item.id,
    name: item.name || item.title || 'Product',
    price: item.price || 0,
    image: item.image || (item.images && item.images[0]) || '',
    dateAdded: new Date().toLocaleDateString(),
    stockStatus: item.stockStatus || (item.stock > 0 ? 'In Stock' : 'Out of Stock')
  }
  const next = [toAdd, ...list]
  saveWishlist(next)
  return next
}

export function removeFromWishlist(id) {
  const next = getWishlist().filter((i) => i.id !== id)
  saveWishlist(next)
  return next
}

export function clearWishlist() {
  saveWishlist([])
}

export default { getWishlist, saveWishlist, addToWishlist, removeFromWishlist, clearWishlist }
