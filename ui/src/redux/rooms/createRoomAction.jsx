import { CREATE_ROOM_REQUEST, CREATE_ROOM_SUCCESS, CREATE_ROOM_FAILED } from "./roomTypes";

import axios from "axios";


export const createRoomAction = (senderId, receiverId) => async (dispatch, getState) => {
    console.log(senderId, receiverId)
    try {

        const config = {
            headers: {
                'Content-type': 'application/json',
                'Authorization': `Bearer ${getState().userLogin.userInfo.access}`
            }
        }


        dispatch({
            type: CREATE_ROOM_REQUEST,
            payload: [senderId, receiverId]
        })

        await axios.get(`http://127.0.0.1:8001/fetch/chat/room/${receiverId}/`, config).then((resp)=>{

            dispatch({
            type: CREATE_ROOM_SUCCESS,
            payload: resp.data

        })


        })

    }

    catch(error) {

        const errMsg = error.response && error.response.data.detail ? error.response.data.detail : error.message

        dispatch({
            type: CREATE_ROOM_FAILED,
            payload: errMsg
        })

    }
}