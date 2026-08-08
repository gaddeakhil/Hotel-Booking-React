import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import hotelData from '../data/hotels.json'

const AppContext = createContext(null)

const USERS_KEY = 'hotel-users'
const AUTH_KEY = 'hotel-auth'
const CART_KEY = 'hotel-cart'
const BOOKINGS_KEY = 'hotel-bookings'

export function AppProvider({ children }) {
  const [hotels] = useState(hotelData)
  const [user, setUser] = useState(null)
  const [cart, setCart] = useState([])
  const [bookings, setBookings] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [destination, setDestination] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setTimeout(() => {
      const storedUser = JSON.parse(localStorage.getItem(AUTH_KEY) || 'null')
      const storedCart = JSON.parse(localStorage.getItem(CART_KEY) || '[]')
      if (storedUser) {
        setUser(storedUser)
        loadBookings(storedUser.email)
      }
      setCart(storedCart)
      setLoading(false)
    }, 250)
  }, [])

  const loadBookings = (email) => {
    const allBookings = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]')
    const userBookings = allBookings.filter((booking) => booking.userEmail === email)
    setBookings(userBookings)
  }

  const saveCart = (items) => {
    setCart(items)
    localStorage.setItem(CART_KEY, JSON.stringify(items))
  }

  const login = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    const existing = users.find((user) => user.email === email && user.password === password)
    if (!existing) {
      throw new Error('Invalid credentials. Please try again.')
    }
    setUser(existing)
    localStorage.setItem(AUTH_KEY, JSON.stringify(existing))
    loadBookings(existing.email)
  }

  const register = ({ name, email, password }) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
    if (users.some((user) => user.email === email)) {
      throw new Error('An account already exists with that email.')
    }
    const newUser = { name, email, password, createdAt: new Date().toISOString() }
    const updatedUsers = [...users, newUser]
    localStorage.setItem(USERS_KEY, JSON.stringify(updatedUsers))
    setUser(newUser)
    localStorage.setItem(AUTH_KEY, JSON.stringify(newUser))
    setBookings([])
  }

  const logout = () => {
    setUser(null)
    setBookings([])
    localStorage.removeItem(AUTH_KEY)
  }

  const addToCart = (hotel) => {
    if (cart.some((item) => item.id === hotel.id)) {
      return
    }
    const updatedCart = [...cart, hotel]
    saveCart(updatedCart)
  }

  const removeFromCart = (hotelId) => {
    const updatedCart = cart.filter((item) => item.id !== hotelId)
    saveCart(updatedCart)
  }

  const clearCart = () => {
    saveCart([])
  }

  const checkout = () => {
    if (!user) {
      throw new Error('Please log in to complete your booking.')
    }
    const total = cart.reduce((sum, item) => sum + item.price, 0)
    const booking = {
      id: `book-${Date.now()}`,
      userEmail: user.email,
      userName: user.name,
      items: cart,
      total,
      date: new Date().toLocaleString(),
      status: 'Confirmed'
    }
    const allBookings = JSON.parse(localStorage.getItem(BOOKINGS_KEY) || '[]')
    localStorage.setItem(BOOKINGS_KEY, JSON.stringify([...allBookings, booking]))
    setBookings((current) => [...current, booking])
    clearCart()
    return booking
  }

  const filteredHotels = useMemo(() => {
    return hotels.filter((hotel) => {
      const matchedQuery = [hotel.name, hotel.location, hotel.description]
        .join(' ')
        .toLowerCase()
        .includes(searchQuery.toLowerCase())
      const matchedLocation = destination
        ? hotel.location.toLowerCase().includes(destination.toLowerCase())
        : true
      const matchedPrice = maxPrice ? hotel.price <= Number(maxPrice) : true
      return matchedQuery && matchedLocation && matchedPrice
    })
  }, [hotels, searchQuery, destination, maxPrice])

  const destinations = useMemo(() => {
    return [...new Set(hotels.map((hotel) => hotel.location.split(',')[0].trim()))]
  }, [hotels])

  return (
    <AppContext.Provider
      value={{
        hotels,
        filteredHotels,
        user,
        cart,
        bookings,
        searchQuery,
        setSearchQuery,
        destination,
        setDestination,
        maxPrice,
        setMaxPrice,
        loading,
        error,
        setError,
        login,
        register,
        logout,
        addToCart,
        removeFromCart,
        checkout,
        clearCart,
        destinations
      }}
    >
      {children}
    </AppContext.Provider>
  )
}

export function useAppContext() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider')
  }
  return context
}
