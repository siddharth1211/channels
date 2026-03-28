import { CREATE_ROOM_REQUEST, CREATE_ROOM_SUCCESS, CREATE_ROOM_FAILED } from "./roomTypes";

const initialState = {
    loading: false,
    room_name: "",
    room_id: "",
    senderId: "",
    receiverId: "",
    connected_users: 0,
    error: ''
}

const createRoomReducer = (state=initialState, action) => {
    switch(action.type) {
        case CREATE_ROOM_REQUEST: return {
            ...state,
            loading: true,
            senderId: action.payload[0],
            receiverId: action.payload[1],

        }

        case CREATE_ROOM_SUCCESS: return {
                loading: false,
                room_name: action.payload.name,
                senderId: action.payload.online[0],
                room_id: action.payload.id,
                receiverId: action.payload.online[1],
                connected_users: 2,
                error: ''
        }        
        case CREATE_ROOM_FAILED: return {
                loading: false,
                room_name: "",
                senderId: action.senderId,
                room_id: action.payload.id,
                receiverId: action.receiverId,
                connected_users: 0,
                error: action.payload
        }

        default: return state


    }
}

export default createRoomReducer