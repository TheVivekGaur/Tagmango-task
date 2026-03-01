import type { PostData } from "../../data/mock";
import Avatar from "../ui/Avatar";
import Icon from "../ui/Icon";

type FeedPostCardProps = {
  post: PostData;
};

const FeedPostCard = ({ post }: FeedPostCardProps) => (
  <article className="overflow-hidden rounded-[16px] border border-[hsl(var(--border))] bg-white shadow-sm">
    <div className="relative overflow-hidden bg-[#E9F7EE] px-4 py-[10px]">
      <span className="pointer-events-none absolute left-[4%] top-[15%] h-[3px] w-[22px] rotate-[-30deg] rounded-full bg-[#E53935]" />
      <span className="pointer-events-none absolute left-[10%] top-[55%] h-[3px] w-[16px] rotate-[50deg] rounded-full bg-[#E53935]" />
      <span className="pointer-events-none absolute left-[19%] top-[20%] h-[3px] w-[14px] rotate-[130deg] rounded-full bg-[#43A047]" />
      <span className="pointer-events-none absolute left-[30%] top-[50%] h-[3px] w-[10px] rotate-[20deg] rounded-full bg-[#FDD835]" />
      <span className="pointer-events-none absolute left-[44%] top-[22%] h-[2px] w-[8px] rotate-[90deg] rounded-full bg-[#43A047]" />
      <span className="pointer-events-none absolute right-[30%] top-[40%] h-[3px] w-[18px] rotate-[-15deg] rounded-full bg-[#FDD835]" />
      <span className="pointer-events-none absolute right-[19%] top-[18%] h-[3px] w-[22px] rotate-[40deg] rounded-full bg-[#FFB300]" />
      <span className="pointer-events-none absolute right-[10%] top-[50%] h-[3px] w-[20px] rotate-[-50deg] rounded-full bg-[#00ACC1]" />
      <span className="pointer-events-none absolute right-[3%] top-[20%] h-[3px] w-[18px] rotate-[25deg] rounded-full bg-[#EC407A]" />
      <p className="relative text-center text-[13px] font-[700] text-[#2E7D32]">
        Your Submission
      </p>
    </div>

    <div className="space-y-[8px] px-[14px] pt-[14px] pb-[10px]">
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
      <p className="text-[14px] leading-[20px] text-gray-800">{post.body}</p>
    </div>

    <div className="relative">
      <div className="aspect-video">
        {post.mediaUrl && (
          <img src={post.mediaUrl} alt="Workout submission" className="h-full w-full object-cover" />
        )}
      </div>
      <div className="absolute inset-0 grid place-items-center">
        <span className="grid size-[48px] place-items-center rounded-full bg-white/70">
          <svg viewBox="0 0 24 24" fill="none" className="size-[20px]">
            <path d="M8.5 6.5l9 5.5-9 5.5V6.5Z" fill="white" />
          </svg>
        </span>
      </div>
    </div>

    <footer className="flex items-center justify-between px-[14px] py-[12px]">
      <div className="flex items-center gap-[10px]">
        <div className="flex items-center gap-[5px] rounded-full bg-gray-100 px-[10px] py-[5px]">
          <span className="text-[13px]">🙏😍</span>
          <span className="text-[13px] font-[600] text-gray-900">18</span>
        </div>
        <button type="button" className="text-gray-400 hover:text-gray-600">
          <Icon name="smile" className="size-[20px]" />
        </button>
        <button type="button" className="text-gray-400 hover:text-gray-600">
          <Icon name="comment" className="size-[20px]" />
        </button>
      </div>
      <p className="text-[13px] font-[500] text-gray-500">{post.commentsCount}</p>
    </footer>
  </article>
);

export default FeedPostCard;
