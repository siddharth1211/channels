import { USER_LOGIN_REQUEST, USER_LOGIN_SUCCESS, USER_LOGIN_FAILED, USER_LOGOUT } from "./userTypes";

import { fetchUserProfileAction } from "./fetchUserProfileAction";

import axios from 'axios';



export const userLoginAction = (username, password) => async (dispatch, getState) => {
    try {

        const config = {
            headers: {
                'Content-type': 'application/json'
            }
        }

        dispatch({
            type: USER_LOGIN_REQUEST
        })

        await axios.post("http://127.0.0.1:8001/api/user/login/", {username: username, password: password}, config).then((resp)=> {
            dispatch({
                type: USER_LOGIN_SUCCESS,
                payload: resp.data
            })

            localStorage.setItem("userInfo", JSON.stringify(resp.data))
            localStorage.setItem("isLogin", true)

        }).then(()=>{
            dispatch(fetchUserProfileAction())
        }).catch((error)=>{

        const errMsg = error.response && error.response.details.data ? error.response.details.data: error.response

        dispatch({
            type: USER_LOGIN_FAILED,
            payload: errMsg
        })

        })

    }

    catch(error) {
        const errMsg = error.response && error.response.details.data ? error.response.details.data: error.response

        dispatch({
            type: USER_LOGIN_FAILED,
            payload: errMsg
        })

    }
}


export const userLogoutAction = () => async (dispatch, getState) => {
    const config = {
            headers: {
                'Content-type': 'application/json'
            }
        }

        await axios.get(`http://127.0.0.1:8001/api/user/logout/${getState().userLogin.userInfo.id}/`, config).then((resp)=>{
          
          if (resp.data === "user logout successfully"){

            dispatch({
            type: USER_LOGOUT
        })

            localStorage.removeItem("userInfo")
            localStorage.removeItem("isLogin")
            localStorage.removeItem("userData")


          }  


        })



    }    

