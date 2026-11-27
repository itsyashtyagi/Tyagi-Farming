import React, { useState } from 'react';
import { X, Users, MessageSquare, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { CommunityPost } from '../../types';
import { useLanguage } from '../../context/LanguageContext';

interface AskQuestionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddPost: (post: CommunityPost) => void;
}

export const AskQuestionModal: React.FC<AskQuestionModalProps> = ({ isOpen, onClose, onAddPost }) => {
  const { language } = useLanguage();
  const [authorName, setAuthorName] = useState('');
  const [authorVillage, setAuthorVillage] = useState('');
  const [topic, setTopic] = useState('');
  const [category, setCategory] = useState<CommunityPost['category']>('Farming Tips');
  const [content, setContent] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName || !topic || !content) return;

    const newPost: CommunityPost = {
      id: `post-${Date.now()}`,
      authorName,
      authorVillage: authorVillage || 'Meerut, UP',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      authorBadge: 'Progressive Farmer',
      timeAgo: 'Just now',
      topic,
      category,
      content,
      likesCount: 1,
      commentsCount: 0,
      sharesCount: 0,
      isLiked: true,
      comments: []
    };

    onAddPost(newPost);
    setSuccess(true);
    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-700 flex items-center justify-center">
              <Users className="w-5 h-5 text-rose-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-900 font-display">
                {language === 'hi' ? 'चौपाल में सवाल या अनुभव साझा करें' : 'Post Question or Experience'}
              </h3>
              <p className="text-xs text-slate-500">
                {language === 'hi' ? '50,000+ साथी किसानों व कृषि वैज्ञानिकों से उत्तर पाएं' : 'Get fast answers from 50,000+ growers & university scientists'}
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-slate-600">
            <X className="w-6 h-6" />
          </button>
        </div>

        {success ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-slate-800">
              {language === 'hi' ? 'आपकी चर्चा पोस्ट हो गई!' : 'Discussion Published!'}
            </h4>
            <p className="text-xs text-slate-600">
              {language === 'hi'
                ? 'साथी किसान और एग्री एक्सपर्ट जल्द ही आपके सवाल का जवाब देंगे।'
                : 'Progressive farmers and agronomists can now view and comment on your post.'}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="pt-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {language === 'hi' ? 'आपका नाम *' : 'Your Name *'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Rajendra Tyagi"
                  value={authorName}
                  onChange={e => setAuthorName(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  {language === 'hi' ? 'गांव / जिला' : 'Village / District'}
                </label>
                <input
                  type="text"
                  placeholder="e.g. Modinagar, Meerut"
                  value={authorVillage}
                  onChange={e => setAuthorVillage(e.target.value)}
                  className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {language === 'hi' ? 'चर्चा की श्रेणी' : 'Discussion Topic Category'}
              </label>
              <select
                value={category}
                onChange={e => setCategory(e.target.value as any)}
                className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
              >
                <option value="Crop Disease">Crop Disease (फसल रोग व उपचार)</option>
                <option value="Farming Tips">Farming Tips (खेती तकनीक व सुझाव)</option>
                <option value="Success Story">Success Story (सफलता की कहानी)</option>
                <option value="Mandi Gossip">Mandi Gossip (मंडी भाव चर्चा)</option>
                <option value="Machinery">Machinery (ट्रैक्टर व कृषि उपकरण)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {language === 'hi' ? 'शीर्षक / मुख्य सवाल *' : 'Topic Headline / Question *'}
              </label>
              <input
                type="text"
                placeholder="e.g. How to control stem borer in early stage paddy?"
                value={topic}
                onChange={e => setTopic(e.target.value)}
                className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                {language === 'hi' ? 'पूरा विवरण लिखें *' : 'Write Full Detail / Experience *'}
              </label>
              <textarea
                rows={4}
                placeholder="Share your exact field observations, crop age, sprays already applied, or your harvest results..."
                value={content}
                onChange={e => setContent(e.target.value)}
                className="w-full text-xs p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-rose-500 focus:outline-none"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl shadow transition-colors"
            >
              {language === 'hi' ? 'चौपाल पर प्रकाशित करें' : 'Publish to Farmer Community'}
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
