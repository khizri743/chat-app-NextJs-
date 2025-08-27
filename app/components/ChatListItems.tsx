// src/components/ChatListItem.tsx

type ChatListItemProps = {
  name: string;
  lastMessage: string;
  timestamp: string;
  avatarUrl: string;
  active?: boolean;
};

export default function ChatListItem({
  name,
  lastMessage,
  timestamp,
  avatarUrl,
  active = false,
}: ChatListItemProps) {
  const activeClass = active ? "bg-gray-200" : "hover:bg-gray-100";

  return (
    <div
      className={`flex items-center p-3 cursor-pointer transition-colors duration-200 ${activeClass}`}
    >
      <img
        src={avatarUrl}
        alt={`${name}'s avatar`}
        className="w-12 h-12 rounded-full mr-4"
      />
      <div className="flex-1">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-gray-800">{name}</h3>
          <p className="text-xs text-gray-500">{timestamp}</p>
        </div>
        <p className="text-sm text-gray-600 truncate">{lastMessage}</p>
      </div>
    </div>
  );
}
