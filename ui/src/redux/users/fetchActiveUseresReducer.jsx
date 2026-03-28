import { FETCH_ACTIVE_USERS_REQUEST, FETCH_ACTIVE_USERS_SUCCESS, FETCH_ACTIVE_USERS_FAILED } from "./userTypes";

const initialState = {
    loading: false,
    activeUsers: [],
    error: ''
}

const fetchActiveUsersReducer = (state=initialState, action) => {
    switch(action.type) {
        case FETCH_ACTIVE_USERS_REQUEST: return {
            ...state,
            loading: true
        }

        case FETCH_ACTIVE_USERS_SUCCESS: return {
                loading: false,
                activeUsers: action.payload,
                error: ''
        }        
        case FETCH_ACTIVE_USERS_FAILED: return {
                loading: false,
                activeUsers: {},
                error: action.payload
        }

        default: return state


    }
}

export default fetchActiveUsersReducer

