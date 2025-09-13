import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const Chats = () => {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const user = useSelector((store) => store.user);
  const currentUserId = user?._id;
  const navigate = useNavigate();

  useEffect(() => {
    const fetchChats = async () => {
      try {
        const res = await axios.get('http://localhost:3000/chat/mychats', { withCredentials: true });
        setChats(res.data || []);
      } catch (err) {
        console.log('Error fetching chats:', err);
        setError('Failed to load chats');
      } finally {
        setLoading(false);
      }
    };
    fetchChats();
  }, []);

  if (loading) return <div className="flex justify-center my-10">Loading chats...</div>;
  if (error) return <div className="flex justify-center my-10 text-red-500">{error}</div>;
  if (!chats.length) return <div className="flex justify-center my-10">No chats found.</div>;

  const openChat = (friendId) => {
    if (!friendId) return;
    navigate(`/chat/${friendId}`);
  };

  return (
    <div className="max-w-xl mx-auto my-10">
      <h1 className="text-2xl font-bold mb-4">Your Chats</h1>
      <ul className="space-y-4">
        {chats.map((chat) => {
          // Find friend (the participant who is not the current user)
          const friend = chat.participants?.find((p) => p._id !== currentUserId);
          const friendName = friend ? `${friend.firstName} ${friend.lastName}` : 'Friend';
          const friendId = friend?._id;

          // Get last message from backend format
          const lastMsgObj =
            chat.messages && chat.messages.length > 0
              ? chat.messages[chat.messages.length - 1]
              : null;

          const lastMessage = lastMsgObj
            ? lastMsgObj.translatedText || lastMsgObj.text || '[No text]'
            : 'No messages yet';

          const lastMsgTime = lastMsgObj?.createdAt
            ? new Date(lastMsgObj.createdAt).toLocaleString()
            : '';

          return (
            <li key={chat._id} className="p-4 bg-base-200 rounded shadow">
              <div className="font-semibold">{friendName}</div>
              <div className="text-gray-600 text-sm">
                Last message: {lastMessage}
              </div>
              {lastMsgTime && (
                <div className="text-xs text-gray-500">At {lastMsgTime}</div>
              )}
              <button
                className="btn btn-primary btn-sm mt-2"
                onClick={() => openChat(friendId)}
              >
                Open Chat
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default Chats;
