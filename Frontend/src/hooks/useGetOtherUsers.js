import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setOtherUser } from '../store/slice/userSlice';
import API from '../services/Api';


const useOtherUsers = () => {
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state) => state.user);
  useEffect(() => {
    if (!isAuthenticated) return;

    const fetchUsers = async () => {
      try {
        const res = await API.get('/user/all');

        if (res.data.success) {
          dispatch(setOtherUser(res.data.data));
        }
      } catch (error) {
        console.log(error);
      }
    };

    fetchUsers();
  }, [dispatch, isAuthenticated]);
};

export default useOtherUsers;
