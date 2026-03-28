import { FETCH_USER_PROFILE_REQUEST, FETCH_USER_PROFILE_SUCCESS, FETCH_USER_PROFILE_FAILED } from "./userTypes";

import axios from "axios";


export const fetchUserProfileAction = () => async (dispatch, getState) => {
    try {

        const config = {
            headers: {
                'Content-type': 'application/json',
                'Authorization': `Bearer ${getState().userLogin.userInfo.access}`
            }
        }

        dispatch({
            type: FETCH_USER_PROFILE_REQUEST
        })

        await axios.get(`http://127.0.0.1:8001/api/user/profile/${getState().userLogin.userInfo.id}/`, config).then((resp)=> {

            dispatch({
                type: FETCH_USER_PROFILE_SUCCESS,
                payload: resp.data
            })

            localStorage.setItem("userData", JSON.stringify(resp.data))



        })

    }

    catch(error) {
        const errMsg = error.response && error.response.details.data ? error.response.details.data: error.response

        dispatch({
            type: FETCH_USER_PROFILE_FAILED,
            payload: errMsg
        })

    }
}