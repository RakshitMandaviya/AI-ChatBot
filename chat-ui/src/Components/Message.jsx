function Message({ role, content }) {
  const isUser = role === "user";

  return (
    <div className={'flex ${isUser ? "justify-end" : "justify-start"} mb-3'}>
      <div
        className={`max-w-[70%] px-4 py-2 rounded-2xl text-sm ${
          isUser
            ? "bg-blue-500 text-white rounded-br-none"
            : "bg-gray-200 text-gray-800 rounded-bl-none"
        }`}
      >
        {content}
      </div>
    </div>
  );
}
export default Message;
