import { createContext, useEffect } from 'react';
import { socket } from '../services/socket';
import {useDispatch, useSelector} from 'react-redux'
import { setOnlineUser } from '../store/slice/userSlice';

export const socketContext = createContext();

const SocketProvider = ({ children }) => {
  const dispatch = useDispatch();
  const { onlineUser, authUser } = useSelector((state)=>state.user)

  useEffect(() => {
    console.log('SocketProvider Mounted');
    console.log('Current User:', authUser);

    if (!authUser) {
      socket.disconnect();
      dispatch(setOnlineUser([]))
      return;
    }

    socket.connect();

    socket.on('connect', () => {
      console.log('Socket Connected:', socket.id);
    });

    socket.on('getOnlineUsers', (users) => {
      dispatch(setOnlineUser(users))
    });

    return () => {
      socket.off('connect');
      socket.off('connect_error');
      socket.off('getOnlineUsers');
      socket.disconnect();
    };
  }, [authUser,dispatch]);

  return (
    <socketContext.Provider value={{ onlineUser }}>
      {children}
    </socketContext.Provider>
  );
};

export default SocketProvider;
