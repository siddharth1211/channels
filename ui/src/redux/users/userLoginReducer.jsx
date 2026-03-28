import { USER_LOGIN_REQUEST, USER_LOGIN_SUCCESS, USER_LOGIN_FAILED, USER_LOGOUT } from "./userTypes";


const initialState = {
    loading: false,
    userInfo: localStorage.getItem("userInfo")?JSON.parse(localStorage.getItem("userInfo")):{},
    isLogin: localStorage.getItem("isLogin")?JSON.parse(localStorage.getItem("isLogin")):false,
    error: ''
}

const userLoginReducer = (state=initialState, action) => {
    switch(action.type) {
        case USER_LOGIN_REQUEST: return {
            ...state,
            loading: true
        }

        case USER_LOGIN_SUCCESS: return {
                loading: false,
                userInfo: action.payload,
                isLogin: true,
                error: ''
        }        
        case USER_LOGIN_FAILED: return {
                loading: false,
                userInfo: {},
                isLogin: false,
                error: action.payload
        }

        case USER_LOGOUT: return {
            isLogin: false

        }


        default: return state


    }
}

export default userLoginReducer