import React from 'react';
import { FeedPost } from '../../../types';
import { ShareIcon, TrashIcon } from '../../icons';
import ImageCarousel from './ImageCarousel';

interface FeedPostCardProps {
    post: FeedPost;
}

const timeSince = (dateString: string) => {
    const date = new Date(dateString);
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    let interval = seconds / 31536000;
    if (interval > 1) return `há ${Math.floor(interval)} anos`;
    interval = seconds / 2592000;
    if (interval > 1) return `há ${Math.floor(interval)} meses`;
    interval = seconds / 86400;
    if (interval > 1) return `há ${Math.floor(interval)} dias`;
    interval = seconds / 3600;
    if (interval > 1) return `há ${Math.floor(interval)} horas`;
    interval = seconds / 60;
    if (interval > 1) return `há ${Math.floor(interval)} min`;
    return `agora`;
};

const FeedPostCard: React.FC<FeedPostCardProps> = ({ post }) => {
    return (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-4">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                        <img src={post.authorAvatar} alt={post.authorName} className="w-10 h-10 rounded-full" />
                        <div>
                            <p className="font-bold text-sm text-slate-800">{post.authorName}</p>
                            <div className="flex items-center gap-1.5">
                                {post.classTags.map(tag => (
                                    <span key={tag} className="text-xs text-slate-500">{tag}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                    <span className="text-xs text-slate-400">{timeSince(post.timestamp)}</span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                    {post.text}
                </p>
            </div>

            {post.images && post.images.length > 0 && (
                <ImageCarousel images={post.images} />
            )}
            
            <div className="px-4 py-2 flex justify-end items-center gap-2 border-t border-slate-100">
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full"><ShareIcon size={18}/></button>
                <button className="p-2 text-slate-500 hover:bg-slate-100 rounded-full"><TrashIcon size={18}/></button>
            </div>
        </div>
    );
};

export default FeedPostCard;