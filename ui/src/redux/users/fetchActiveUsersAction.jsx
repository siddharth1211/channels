import { FETCH_ACTIVE_USERS_REQUEST, FETCH_ACTIVE_USERS_SUCCESS, FETCH_ACTIVE_USERS_FAILED } from "./userTypes";

import axios from "axios";


export const fetchActiveUsersAction = () => async (dispatch, getState) => {
    try {

        const config = {
            headers: {
                'Content-type': 'application/json',
            }
        }

        dispatch({
            type: FETCH_ACTIVE_USERS_REQUEST
        })

        await axios.get(`http://127.0.0.1:8001/api/fetch/active/users/`, config).then((resp)=> {

            dispatch({
                type: FETCH_ACTIVE_USERS_SUCCESS,
                payload: resp.data
            })


        })

    }

    catch(error) {
        const errMsg = error.response && error.response.details.data ? error.response.details.data: error.response

        dispatch({
            type: FETCH_ACTIVE_USERS_FAILED,
            payload: errMsg
        })

    }
}