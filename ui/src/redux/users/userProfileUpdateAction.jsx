import { UPDATE_USER_PROFILE_REQUEST, UPDATE_USER_PROFILE_SUCCESS, UPDATE_USER_PROFILE_FAILED } from "./userTypes";

import axios from "axios";
import { fetchUserProfileAction } from "./fetchUserProfileAction";

export const userProfileUpdateAction = (args) => async (dispatch, getState) => {
    try {

        const config = {
            headers: {
                'Content-type': 'multipart/form-data',
                'authorization': `Bearer ${getState().userLogin.userInfo.access}`
            }
        }

        dispatch({
            type: UPDATE_USER_PROFILE_REQUEST
        })

        await axios.patch(`http://127.0.0.1:8001/api/user/update/profile/${getState().userLogin.userInfo.id}/`, args, config).then((resp)=> {
            dispatch({
                type: UPDATE_USER_PROFILE_SUCCESS,
                payload: resp.data
            })

        }).then(()=>{
            dispatch(fetchUserProfileAction())
        }).catch((err)=>{

            const errMsg = err.response && err.response.data.detail ? err.response.data.detail : err.message


        dispatch({
            type: UPDATE_USER_PROFILE_FAILED,
            payload: errMsg
        })

        })

    }

    catch(error) {

                const errMsg = error.response && error.response.data.detail ? error.response.data.detail : error.message

        dispatch({
            type: UPDATE_USER_PROFILE_FAILED,
            payload: errMsg
        })

    }
}
