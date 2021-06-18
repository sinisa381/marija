export default function reducer(state, action) {
  switch (action.type) {
    case 'SET_APP_VALUES':
      return {
        ...state,
        ...action.data
      }
    case 'SET_USER':
      console.log(action.data)
      return {
        ...state,
        user: action.data
      }
    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.data.isLoading,
        nextPage: action.data.nextPage
      }
    default:
      return state;
  }
}