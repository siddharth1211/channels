import userLoginReducer from "./users/userLoginReducer";
import { combineReducers } from "redux";
import fetchUserProfileReducer from "./users/fetchUserProfileReducer";
import userRegisterReducer from "./users/userRegisterReducer";
import userProfileUpdateReducer from "./users/userProfileUpdateReducer";
import fetchActiveUsersReducer from "./users/fetchActiveUseresReducer";
import createRoomReducer from "./rooms/createRoomReducer";
import fetchMessageListReducer from "./message/messageListReducer";

const reducer = combineReducers({userLogin: userLoginReducer, userProfile: fetchUserProfileReducer, resister: userRegisterReducer, 
    userUpdate:userProfileUpdateReducer, activeUserData: fetchActiveUsersReducer, createRoom: createRoomReducer, msgData: fetchMessageListReducer})

export default reducer