import React, { useState } from 'react';
import { 
  Users, 
  MessageSquare, 
  Heart, 
  Share2, 
  Plus, 
  Filter, 
  CheckCircle2, 
  Award, 
  Send,
  MapPin,
  Clock,
  Sparkles
} from 'lucide-react';
import { COMMUNITY_POSTS_DATA } from '../../data/communityData';
import { CommunityPost } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { AskQuestionModal } from './AskQuestionModal';

export const FarmerCommunity: React.FC = () => {
  const { language } = useLanguage();
  const [posts, setPosts] = useState<CommunityPost[]>(COMMUNITY_POSTS_DATA);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isAskModalOpen, setIsAskModalOpen] = useState(false);
  const [newCommentText, setNewCommentText] = useState<{ [postId: string]: string }>({});

  const categories = ['All', 'Success Story', 'Crop Disease', 'Farming Tips', 'Mandi Gossip', 'Machinery'];

  const filteredPosts = posts.filter(p => {
    return selectedCategory === 'All' || p.category === selectedCategory;
  });

  const handleLikeToggle = (postId: string) => {
    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const isLiked = !p.isLiked;
          return {
            ...p,
            isLiked,
            likesCount: isLiked ? p.likesCount + 1 : p.likesCount - 1
          };
        }
        return p;
      })
    );
  };

  const handleAddComment = (postId: string) => {
    const text = newCommentText[postId];
    if (!text || text.trim() === '') return;

    setPosts(prev =>
      prev.map(p => {
        if (p.id === postId) {
          const newComment = {
            id: `c-${Date.now()}`,
            author: 'You (Progressive Farmer)',
            badge: 'Farmer',
            text: text.trim(),
            time: 'Just now'
          };
          return {
            ...p,
            commentsCount: p.commentsCount + 1,
            comments: [...p.comments, newComment]
          };
        }
        return p;
      })
    );

    setNewCommentText(prev => ({ ...prev, [postId]: '' }));
  };

  const handleAddNewPost = (newPost: CommunityPost) => {
    setPosts(prev => [newPost, ...prev]);
  };

  return (
    <div className="py-10 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Module Header Banner */}
        <div className="bg-gradient-to-r from-rose-900 via-rose-800 to-slate-900 text-white rounded-3xl p-8 sm:p-10 mb-10 shadow-xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-72 h-72 bg-white/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-rose-700 text-rose-100 border border-rose-600">
                <Users className="w-3.5 h-3.5" />
                <span>Module 6 • Kisan Charcha & Peer Network</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold font-display">
                {language === 'hi' ? 'किसान चौपाल (अनुभव व चर्चा मंच)' : 'Farmer Community (Kisan Charcha)'}
              </h1>

              <p className="text-sm sm:text-base text-rose-100 leading-relaxed">
                {language === 'hi'
                  ? 'देशभर के 50,000+ प्रगतिशील किसानों से जुड़ें, फसल रोग व कीट पर तुरंत समाधान पाएं और अपने सफल खेती प्रयोग साझा करें।'
                  : 'Connect with 50,000+ progressive growers, discuss practical farm challenges, swap machinery advice, and share milestone harvests.'}
              </p>
            </div>

            {/* Ask Question CTA */}
            <button
              onClick={() => setIsAskModalOpen(true)}
              className="flex items-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-harvest-500 to-harvest-600 hover:from-harvest-600 hover:to-harvest-700 text-forest-950 font-bold text-sm rounded-xl shadow-lg shadow-harvest-600/30 transition-all hover:scale-105 shrink-0 self-start md:self-center"
            >
              <Plus className="w-5 h-5" />
              <span>{language === 'hi' ? '+ सवाल या अनुभव पूछें' : '+ Share Experience / Ask'}</span>
            </button>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-6">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat === 'All' ? (language === 'hi' ? 'सभी चर्चाएं' : 'All Discussions') : cat}
            </button>
          ))}
        </div>

        {/* Discussion Posts Feed */}
        <div className="max-w-4xl mx-auto space-y-6">
          {filteredPosts.map(post => (
            <div
              key={post.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4 hover:shadow-md transition-shadow"
            >
              {/* Author Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={post.authorAvatar}
                    alt={post.authorName}
                    className="w-12 h-12 rounded-full object-cover ring-2 ring-forest-500/20"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900 text-sm sm:text-base">
                        {post.authorName}
                      </h4>
                      <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-forest-50 text-forest-700 border border-forest-200 flex items-center gap-1">
                        <Award className="w-3 h-3 text-harvest-500" />
                        <span>{post.authorBadge}</span>
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        <span>{post.authorVillage}</span>
                      </span>
                      <span>•</span>
                      <span>{post.timeAgo}</span>
                    </div>
                  </div>
                </div>

                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                  {post.category}
                </span>
              </div>

              {/* Topic & Content */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 mb-2 font-display">
                  {post.topic}
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  {post.content}
                </p>
              </div>

              {/* Post Images if any */}
              {post.images && post.images.length > 0 && (
                <div className="rounded-2xl overflow-hidden max-h-80 w-full bg-slate-100">
                  <img
                    src={post.images[0]}
                    alt="Post attachment"
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* Social Counters & Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => handleLikeToggle(post.id)}
                    className={`flex items-center gap-1.5 font-bold transition-colors ${
                      post.isLiked ? 'text-rose-600' : 'hover:text-rose-600 text-slate-600'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${post.isLiked ? 'fill-rose-600 text-rose-600' : ''}`} />
                    <span>{post.likesCount} {language === 'hi' ? 'पसंद' : 'Likes'}</span>
                  </button>

                  <div className="flex items-center gap-1.5 text-slate-600 font-bold">
                    <MessageSquare className="w-4 h-4" />
                    <span>{post.comments.length} {language === 'hi' ? 'टिप्पणियां' : 'Replies'}</span>
                  </div>
                </div>

                <button
                  onClick={() => alert(language === 'hi' ? 'लिंक कॉपी हो गया!' : 'Discussion link copied!')}
                  className="flex items-center gap-1 hover:text-slate-800 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>{language === 'hi' ? 'साझा करें' : 'Share'}</span>
                </button>
              </div>

              {/* Comments Section */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                {post.comments.map(c => (
                  <div key={c.id} className="bg-slate-50 p-3 rounded-xl border border-slate-100 text-xs space-y-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-slate-900">{c.author}</span>
                      <span className="text-[10px] text-slate-400">{c.time}</span>
                    </div>
                    <p className="text-slate-700">{c.text}</p>
                  </div>
                ))}

                {/* Add Comment Input */}
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="text"
                    placeholder={language === 'hi' ? 'अपनी राय या उत्तर लिखें...' : 'Reply to this farmer...'}
                    value={newCommentText[post.id] || ''}
                    onChange={e => setNewCommentText({ ...newCommentText, [post.id]: e.target.value })}
                    onKeyDown={e => {
                      if (e.key === 'Enter') handleAddComment(post.id);
                    }}
                    className="flex-1 text-xs p-2.5 border border-slate-200 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  />
                  <button
                    onClick={() => handleAddComment(post.id)}
                    className="p-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl transition-colors"
                    title="Send reply"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Ask Question Modal */}
      <AskQuestionModal
        isOpen={isAskModalOpen}
        onClose={() => setIsAskModalOpen(false)}
        onAddPost={handleAddNewPost}
      />
    </div>
  );
};
