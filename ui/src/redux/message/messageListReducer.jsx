import { FETCH_MESSAGE_LIST_FAILED, FETCH_MESSAGE_LIST_REQUEST, FETCH_MESSAGE_LIST_SUCCESS } from "./messageTypes"


const initialState = {
    loading: false,
    msgList: [],
    error: ''
}

const fetchMessageListReducer = (state=initialState, action) => {
    switch(action.type) {
        case FETCH_MESSAGE_LIST_REQUEST: return {
            ...state,
            loading: true
        }

        case FETCH_MESSAGE_LIST_SUCCESS: return {
                loading: false,
                msgList: action.payload,
                error: ''
        }        
        case FETCH_MESSAGE_LIST_FAILED: return {
                loading: false,
                msgList: [],
                error: action.payload
        }

        default: return state


    }
}

export default fetchMessageListReducer
