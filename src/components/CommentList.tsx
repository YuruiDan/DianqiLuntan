import type { DisplayComment } from '../types/models'
import { formatDateTime, getInitials } from '../utils'

interface CommentListProps {
  comments: DisplayComment[]
}

export default function CommentList({ comments }: CommentListProps) {
  if (comments.length === 0) {
    return (
      <div className="panel p-4 text-sm text-ink-700">
        鏆傛棤璇勮锛屾杩庡彂甯冪涓€鏉¤鐐癸紝杩炴帴鍘嗗彶涓庡綋浠ｆ妧鏈伒鎰熴€?      </div>
    )
  }

  return (
    <div className="space-y-3">
      {comments.map((comment) => (
        <div key={comment.id} className="panel p-4">
          <div className="mb-2 flex items-start gap-3">
            {comment.authorAvatarImage ? (
              <img
                src={comment.authorAvatarImage}
                alt={`${comment.authorName} 澶村儚`}
                className="h-10 w-10 rounded-full object-cover"
                loading="lazy"
                decoding="async"
              />
            ) : (
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br ${comment.authorAvatarGradient} text-xs font-bold text-white`}
              >
                {getInitials(comment.authorName)}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-semibold text-ink-900">{comment.authorName}</span>
                <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[11px] font-semibold text-indigo-700">
                  {comment.authorRoleLabel}
                </span>
              </div>
              <div className="mt-1 text-xs text-indigo-600">{formatDateTime(comment.createdAt)}</div>
            </div>
          </div>
          <p className="whitespace-pre-wrap leading-7 text-ink-800">{comment.content}</p>
        </div>
      ))}
    </div>
  )
}

