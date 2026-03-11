import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '../store'
import { logout } from '../store/authSlice'

export function useAuth() {
  const dispatch = useDispatch<AppDispatch>()
  const { user, token, isAuthenticated } = useSelector(
    (state: RootState) => state.auth
  )

  const handleLogout = () => {
    dispatch(logout())
  }

  return {
    user,
    token,
    isAuthenticated,
    logout: handleLogout,
  }
}
