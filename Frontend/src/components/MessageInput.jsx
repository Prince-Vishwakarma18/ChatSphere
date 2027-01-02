import React, { useEffect, useState } from 'react';
import { Send, Paperclip, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { socket } from '../services/socket';
import playNotification from '../utils/PlayNotification';
import { useDispatch, useSelector } from 'react-redux';
import { addMessage } from '../store/slice/chatSlice';
import API from '../services/Api';

function MessageInput() {
  const dispatch = useDispatch();
  const { selectedUser } = useSelector((state) => state.user);

  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSendMsg = async (e) => {
    e.preventDefault();

    if ((!text.trim() && !image) || loading || !selectedUser) return;

    const formData = new FormData();

    if (text.trim()) formData.append('text', text.trim());
    if (image) formData.append('image', image);

    try {
      setLoading(true);
      const res = await API.post(`/message/SEND/${selectedUser._id}`, formData);

      if (res.data.success) {
        dispatch(addMessage(res.data.data));
        playNotification();
        setText('');
        setImage(null);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || 'Message sending failed');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const handleNewMessage = (msg) => {
      if (String(msg.senderId) === String(selectedUser?._id)) {
        dispatch(addMessage(msg));
      }
    };

    socket.on('newMessage', handleNewMessage);

    return () => {
      socket.off('newMessage', handleNewMessage);
    };
  }, [dispatch, selectedUser?._id]);

  return (
    <div className="mx-1 my-1 border-t border-gray-800 rounded-2xl">
      {image && (
        <div className="mb-3 relative inline-block">
          <img
            src={URL.createObjectURL(image)}
            alt="Preview"
            className="w-20 h-20 object-cover rounded-md"
          />

          <button className='absolute top-0 right-0 rounded-4xl bg-black/50 p-0.5 m-0.5 hover:zoom-105' type="button" onClick={() => setImage(null)}>
            <X color='red' size={16} />
          </button>
        </div>
      )}

      <form
        onSubmit={handleSendMsg}
        className="flex items-center gap-4 bg-[#1a1c2b] rounded-2xl px-4 py-3"
      >
        <label className="cursor-pointer text-gray-400 hover:text-white">
          <Paperclip size={21} />

          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => setImage(e.target.files[0] || null)}
          />
        </label>

        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 bg-transparent text-white outline-none min-w-0"
        />

        <button
          type="submit"
          disabled={loading || (!text.trim() && !image)}
          className="bg-blue-800 p-3 rounded-xl text-white disabled:opacity-50"
        >
          <Send size={19} />
        </button>
      </form>
    </div>
  );
}

export default MessageInput;
