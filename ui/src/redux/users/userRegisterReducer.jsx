import { USER_REGISTER_REQUEST, USER_REGISTER_SUCCESS, USER_REGISTER_FAILED } from "./userTypes";


const initialState = {
    loading: false,
    user: {},
    error: ''
}

const userRegisterReducer = (state=initialState, action) => {
    switch(action.type) {
        case USER_REGISTER_REQUEST: return {
            ...state,
            loading: true
        }

        case USER_REGISTER_SUCCESS: return {
                loading: false,
                user: action.payload,
                error: ''
        }        
        case USER_REGISTER_FAILED: return {
                loading: false,
                user: {},
                error: action.payload
        }

        default: return state


    }
}

export default userRegisterReducer