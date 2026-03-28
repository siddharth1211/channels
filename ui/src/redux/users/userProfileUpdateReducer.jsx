import { UPDATE_USER_PROFILE_REQUEST, UPDATE_USER_PROFILE_SUCCESS, UPDATE_USER_PROFILE_FAILED } from "./userTypes";


const initialState = {
    loading: false,
    userData: {},
    error: ''
}

const userProfileUpdateReducer = (state=initialState, action) => {
    switch(action.type) {
        case UPDATE_USER_PROFILE_REQUEST: return {
            ...state,
            loading: true
        }

        case UPDATE_USER_PROFILE_SUCCESS: return {
                loading: false,
                userData: action.payload,
                error: ''
        }        
        case UPDATE_USER_PROFILE_FAILED: return {
                loading: false,
                userData: {},
                error: action.payload
        }


        default: return state


    }
}

export default userProfileUpdateReducer