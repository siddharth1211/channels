import { FETCH_MESSAGE_LIST_FAILED, FETCH_MESSAGE_LIST_REQUEST, FETCH_MESSAGE_LIST_SUCCESS } from "./messageTypes"

import axios from "axios"

export const fetchMessageListAction = (room_name) => async (dispatch, getState) => {
    try {

        const config = {
            headers: {
                'Content-type': 'application/json',
            }
        }


        dispatch({
            type: FETCH_MESSAGE_LIST_REQUEST,
        })

        await axios.get(`http://127.0.0.1:8001/fetch/messages/${room_name}/`, config).then((resp)=>{

            dispatch({
            type: FETCH_MESSAGE_LIST_SUCCESS,
            payload: resp.data

        })


        })

    }

    catch(error) {

        const errMsg = error.response && error.response.data.detail ? error.response.data.detail : error.message

        dispatch({
            type: FETCH_MESSAGE_LIST_FAILED,
            payload: errMsg
        })

    }
}