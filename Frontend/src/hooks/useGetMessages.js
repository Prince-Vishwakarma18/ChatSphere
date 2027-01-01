import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setMessage } from '../store/slice/chatSlice';
import API from '../services/Api';

const useMessages = () => {
  const dispatch = useDispatch();
  const {selectedUser} = useSelector((state)=>state.user)

  useEffect(() => {
    if (!selectedUser?._id) return;

    const fetchMessages = async () => {
      try {
        const res = await API.get(`/message/${selectedUser._id}`, {
          withCredentials: true,
        });
        dispatch(setMessage(res.data.data));
      } catch (error) {
        console.error('Error fetching messages:', error);
      }
    };

    fetchMessages();
  }, [selectedUser, dispatch]);
};

export default useMessages;
