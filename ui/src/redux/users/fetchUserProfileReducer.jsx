import { FETCH_USER_PROFILE_REQUEST, FETCH_USER_PROFILE_SUCCESS, FETCH_USER_PROFILE_FAILED } from "./userTypes";

const initialState = {
    loading: false,
    userData: localStorage.getItem("userData")?JSON.parse(localStorage.getItem("userData")):{},
    error: ''
}

const fetchUserProfileReducer = (state=initialState, action) => {
    switch(action.type) {
        case FETCH_USER_PROFILE_REQUEST: return {
            ...state,
            loading: true
        }

        case FETCH_USER_PROFILE_SUCCESS: return {
                loading: false,
                userData: action.payload,
                error: ''
        }        
        case FETCH_USER_PROFILE_FAILED: return {
                loading: false,
                userData: {},
                error: action.payload
        }

        default: return state


    }
}

export default fetchUserProfileReducer