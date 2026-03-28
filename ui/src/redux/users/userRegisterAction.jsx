import { USER_REGISTER_REQUEST, USER_REGISTER_SUCCESS, USER_REGISTER_FAILED } from "./userTypes";

import axios from 'axios';

import { userLoginAction } from "./userLoginAction";

export const userRegisterAction = (username, email, password, password2) => async (dispatch, getState) => {
    try {

        const config = {
            headers: {
                'Content-type': 'application/json'
            }
        }

        dispatch({
            type: USER_REGISTER_REQUEST
        })

        await axios.post("http://127.0.0.1:8001/api/user/register/", {username: username, email: email, password: password, password2:password2}, config).then((resp)=> {
            dispatch({
                type: USER_REGISTER_SUCCESS,
                payload: resp.data.message
            })


            if (resp.data.message==='user created successfully!'){

                dispatch(userLoginAction(username, password))

            }


        }).catch((error)=>{

        const errMsg = error.response && error.response.details.data ? error.response.details.data: error.response

        dispatch({
            type: USER_REGISTER_FAILED,
            payload: errMsg
        })

        })

    }

    catch(error) {
        const errMsg = error.response && error.response.details.data ? error.response.details.data: error.response

        dispatch({
            type: USER_REGISTER_FAILED,
            payload: errMsg
        })

    }
}