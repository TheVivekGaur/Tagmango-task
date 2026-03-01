import type { PostData } from "../../data/mock";
import Avatar from "../ui/Avatar";
import Icon from "../ui/Icon";

type SubscriberPostCardProps = {
  post: PostData;
  checklist: string[];
};

const PARTICIPANT_AVATARS = [
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=40&q=80",
  "https://images.unsplash.com/photo-1544725176-7c40e5a71c5e?auto=format&fit=crop&w=40&q=80",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=40&q=80",
];

const SubscriberPostCard = ({ post, checklist }: SubscriberPostCardProps) => (
  <section className="overflow-hidden rounded-[16px] border border-[hsl(var(--border))] bg-white shadow-sm">
    <header className="px-[16px] py-[18px] text-center">
      <div className="mb-[6px] flex flex-wrap items-center justify-center gap-x-[6px] gap-y-[2px]">
        <span className="text-[18px] font-[800] leading-[24px] text-gray-900">See what others</span>
        <div className="flex items-center">
          {PARTICIPANT_AVATARS.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`participant ${i + 1}`}
              className="size-[28px] rounded-full border-2 border-white object-cover"
              style={{ marginLeft: i === 0 ? 0 : -8, zIndex: 3 - i, position: "relative" }}
            />
          ))}
        </div>
        <span className="text-[18px] font-[800] leading-[24px] text-gray-900">shared</span>
      </div>
      <p className="text-[13px] leading-[18px] text-gray-500">
        <span className="font-[700] text-gray-900">85+</span> participants already completed
      </p>
    </header>

    <div className="px-[12px] pb-[12px]">
      <article className="overflow-hidden rounded-[14px] border border-[hsl(var(--border))] bg-white">
        <div className="flex items-center gap-[6px] border-b border-[hsl(var(--border))] px-[14px] py-[10px]">
          <Icon name="pin" className="size-[13px] rotate-[-45deg] text-gray-700" />
          <span className="text-[12px] font-[500] text-gray-600">This is a pinned post</span>
        </div>

        <div className="space-y-[12px] p-[14px]">
          <header className="flex items-center justify-between">
            <div className="flex items-center gap-[10px]">
              <Avatar src={post.avatarUrl} alt={post.author} className="size-[40px]" />
              <div>
                <h3 className="text-[15px] font-[600] leading-[20px] text-gray-900">{post.author}</h3>
                <p className="text-[12px] leading-[16px] text-gray-400">{post.timestamp}</p>
              </div>
            </div>
            <button type="button" className="rounded-full p-[4px] text-gray-400 hover:text-gray-600">
              <Icon name="dots" className="size-[16px]" />
            </button>
          </header>

          <p className="text-[13px] leading-[19px] text-gray-700">{post.body}</p>

          <ul className="space-y-[10px]">
            {checklist.map((item, index) => (
              <li key={item} className="flex items-center gap-[10px] text-[13px] leading-[18px] text-gray-800">
                <span className="flex size-[20px] shrink-0 items-center justify-center rounded-[5px] bg-[#EEF2F6] text-[11px] font-[700] text-[#334155]">
                  {index + 1}
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </article>
    </div>
  </section>
);

export default SubscriberPostCard;
