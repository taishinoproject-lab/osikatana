/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Compass, 
  ShieldCheck, 
  Sparkles, 
  CheckCircle2, 
  X,
  ExternalLink,
  ChevronRight,
  Heart
} from "lucide-react";
import { Exhibition, Sword, AppreciationRecord } from "../types";
import { getExhibitionSwords, getExhibitionStatus } from "../data";

interface ExhibitionDetailProps {
  exhibition: Exhibition;
  swords: Sword[];
  followedSwords: string[];
  appreciationRecords: AppreciationRecord[];
  onToggleFollow: (swordKey: string) => void;
  onAddAppreciation: (record: Omit<AppreciationRecord, "id">) => void;
  onBack: () => void;
  onSelectSword: (sword: Sword) => void;
}

export default function ExhibitionDetail({
  exhibition,
  swords,
  followedSwords,
  appreciationRecords,
  onToggleFollow,
  onAddAppreciation,
  onBack,
  onSelectSword
}: ExhibitionDetailProps) {
  const [appreciationSword, setAppreciationSword] = useState<Sword | null>(null);
  const [appreciationDate, setAppreciationDate] = useState("2026-07-12");
  const [appreciationComment, setAppreciationComment] = useState("");
  const [showWebsiteToast, setShowWebsiteToast] = useState(false);

  const CURRENT_DATE_STR = "2026/07/12";
  const status = getExhibitionStatus(exhibition, CURRENT_DATE_STR);

  // Retrieve matching national treasures in our database
  const featuredSwords = getExhibitionSwords(exhibition);

  const handleOpenAppreciation = (sword: Sword) => {
    setAppreciationSword(sword);
    setAppreciationDate("2026-07-12");
    setAppreciationComment("");
  };

  const handleSaveAppreciation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appreciationSword || !appreciationComment.trim()) return;

    onAddAppreciation({
      swordName: appreciationSword.name,
      swordGo: appreciationSword.go || undefined,
      date: appreciationDate,
      comment: appreciationComment.substring(0, 1000),
      exhibitionTitle: exhibition.title
    });

    setAppreciationSword(null);
    setAppreciationComment("");
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Header with back navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs text-ai font-bold hover:text-shui transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>一覧へ戻る</span>
        </button>

        <span className="text-[11px] text-gray-400 font-mono">
          ID: {exhibition.id}
        </span>
      </div>

      {/* Exhibition Information Overview Card */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4 relative overflow-hidden">
        <div className="absolute right-0 bottom-0 w-32 h-32 bg-shui/5 rounded-full blur-xl pointer-events-none" />

        {exhibition.imageUrl && (
          <div className="w-full h-48 md:h-64 rounded-xl overflow-hidden bg-gray-100 border border-gray-100 mb-4">
            <img 
              src={exhibition.imageUrl} 
              alt={`${exhibition.title} チラシ`} 
              className="w-full h-full object-cover object-top"
              referrerPolicy="no-referrer"
            />
          </div>
        )}

        <div className="space-y-2">
          <div className="flex items-center gap-1.5">
            {status === "active" ? (
              <span className="text-[10px] bg-red-50 text-shui border border-red-100 px-2.5 py-0.5 rounded font-bold font-mono">
                開催中
              </span>
            ) : (
              <span className="text-[10px] bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-0.5 rounded font-bold font-mono">
                近日開催
              </span>
            )}
            
            <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-mono font-medium">
              {exhibition.prefecture}
            </span>
          </div>

          <h2 className="text-xl md:text-2xl font-serif font-bold text-gray-950 leading-tight">
            {exhibition.title}
          </h2>
        </div>

        {/* Info list */}
        <div className="space-y-3 pt-3 border-t border-gray-50 text-xs">
          <div className="flex items-start gap-2.5">
            <MapPin className="w-4 h-4 text-shui mt-0.5 shrink-0" />
            <div>
              <span className="text-[10px] text-gray-400 font-bold block">会場 / 美術館</span>
              <span className="text-gray-800 font-bold text-sm">{exhibition.museum}</span>
              <span className="text-gray-400 text-[10px] block mt-0.5">
                所在地：日本国内 ({exhibition.prefecture})
              </span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Calendar className="w-4 h-4 text-shui mt-0.5 shrink-0" />
            <div>
              <span className="text-[10px] text-gray-400 font-bold block">展覧会 会期</span>
              <span className="text-gray-800 font-mono text-sm">{exhibition.start_date} ~ {exhibition.end_date}</span>
              <span className="text-gray-400 text-[10px] block mt-0.5">
                ※開館時間・休館日は各美術館の公式スケジュールに準じます。
              </span>
            </div>
          </div>
        </div>

        {/* Website Button */}
        <div className="pt-2">
          {exhibition.url ? (
            <a
              href={exhibition.url}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-ai hover:bg-ai-light text-white text-xs font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>美術館 公式サイトへ</span>
            </a>
          ) : (
            <button
              onClick={() => {
                setShowWebsiteToast(true);
                setTimeout(() => setShowWebsiteToast(false), 3000);
              }}
              className="w-full bg-ai hover:bg-ai-light text-white text-xs font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>美術館 公式サイトへ（外部模擬リンク）</span>
            </button>
          )}
        </div>

        {showWebsiteToast && (
          <div className="absolute top-3 left-3 right-3 bg-gray-900 text-white rounded-lg p-2.5 text-center text-xs shadow-md animate-fade-in font-medium">
            🔗 外部の展覧会公式サイトへジャンプしました (デモ遷移完了)
          </div>
        )}
      </div>

      {/* Featured Swords list (出品刀剣) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4.5 h-4.5 text-shui" />
            <h3 className="font-serif font-bold text-base text-ai">本展で見られる国宝刀剣 ({featuredSwords.length}振)</h3>
          </div>
        </div>

        <div className="space-y-4">
          {featuredSwords.map((sword) => {
            const swordKey = sword.go || sword.name;
            const isFollowed = followedSwords.includes(swordKey);
            const isAppreciated = appreciationRecords.some(r => r.swordName === sword.name || (sword.go && r.swordGo === sword.go));

            return (
              <div
                key={sword.display_name}
                className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center md:justify-between gap-4"
              >
                {/* Details click field */}
                <div 
                  onClick={() => onSelectSword(sword)}
                  className="flex-1 space-y-1.5 cursor-pointer group"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[9px] bg-amber-50 text-amber-700 border border-amber-100 px-1.5 py-0.5 rounded font-mono font-bold">
                      {sword.designation}
                    </span>
                    <span className="text-[10px] text-gray-400 font-mono font-medium">{sword.category}</span>
                  </div>

                  <h4 className="font-serif font-bold text-gray-900 group-hover:text-shui transition-colors text-base">
                    {sword.go || sword.name}
                  </h4>

                  <p className="text-[11px] text-gray-500 font-sans">
                    刀工: {sword.swordsmith} • 時代: {sword.era} • 通常所蔵先: {sword.usual_owner}
                  </p>
                </div>

                {/* Interaction buttons */}
                <div className="flex items-center gap-2 shrink-0 border-t border-gray-50 pt-3 md:border-t-0 md:pt-0">
                  <button
                    onClick={() => onToggleFollow(swordKey)}
                    className="p-2.5 border border-gray-100 hover:bg-gray-50 rounded-xl cursor-pointer transition-all"
                    title="お気に入りフォロー"
                  >
                    <Heart className={`w-4 h-4 ${isFollowed ? "fill-shui text-shui" : "text-gray-300"}`} />
                  </button>

                  {isAppreciated ? (
                    <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-800 border border-emerald-100 px-3 py-2 rounded-xl text-xs font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      <span>会えた！記録済</span>
                    </div>
                  ) : (
                    <button
                      onClick={() => handleOpenAppreciation(sword)}
                      className="bg-shui hover:bg-shui-hover text-white font-bold py-2 px-3.5 rounded-xl text-xs cursor-pointer transition-all flex items-center gap-1"
                    >
                      <Compass className="w-3.5 h-3.5" />
                      <span>会えた！</span>
                    </button>
                  )}

                  <button
                    onClick={() => onSelectSword(sword)}
                    className="p-2.5 bg-gray-50 hover:bg-gray-100 rounded-xl cursor-pointer text-gray-600 transition-all flex items-center gap-0.5"
                  >
                    <span className="text-xs font-bold">詳細</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ==================== APPRECIATION DRAWER INSIDE EXHIBITION DETAIL ==================== */}
      {appreciationSword && (
        <div className="fixed inset-0 bg-black/65 z-50 flex items-end justify-center transition-opacity animate-fade-in">
          <div 
            className="bg-white w-full max-w-lg rounded-t-3xl shadow-2xl p-6 space-y-4 overflow-y-auto max-h-[90vh] animate-slide-up"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Title bar */}
            <div className="flex items-center justify-between border-b border-gray-100 pb-3.5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-shui" />
                <h3 className="font-serif font-bold text-ai text-lg">
                  「{appreciationSword.go || appreciationSword.name}」に会えた記録
                </h3>
              </div>
              <button 
                onClick={() => setAppreciationSword(null)}
                className="p-1.5 hover:bg-gray-100 rounded-full transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveAppreciation} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 block">
                  鑑賞日 (巡拝日付)
                </label>
                <div className="relative">
                  <input
                    type="date"
                    required
                    value={appreciationDate}
                    onChange={(e) => setAppreciationDate(e.target.value)}
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-shui/50 focus:bg-white transition-all font-mono"
                  />
                  <Calendar className="absolute right-3.5 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-500 block">
                  出会った展示会
                </label>
                <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-100 text-xs text-gray-700 font-bold">
                  {exhibition.title}
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="text-xs font-bold text-gray-500 block">
                    鑑賞の感想 (1000文字以内)
                  </label>
                  <span className={`text-[10px] font-mono font-medium ${appreciationComment.length > 950 ? "text-shui" : "text-gray-400"}`}>
                    {appreciationComment.length} / 1000 文字
                  </span>
                </div>
                <textarea
                  required
                  rows={5}
                  maxLength={1000}
                  placeholder="刃文や地鉄の輝き、展示室での佇まい、抱いた感動などを自由に書き留めましょう..."
                  value={appreciationComment}
                  onChange={(e) => appreciationComment.length < 1000 && setAppreciationComment(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs focus:outline-none focus:ring-2 focus:ring-shui/50 focus:bg-white transition-all font-sans leading-relaxed"
                />
              </div>

              {/* Action buttons inside drawer */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setAppreciationSword(null)}
                  className="w-1/3 border border-gray-200 hover:bg-gray-50 text-gray-600 font-bold py-3 rounded-xl text-xs transition-colors cursor-pointer"
                >
                  キャンセル
                </button>
                <button
                  type="submit"
                  className="w-2/3 bg-shui hover:bg-shui-hover text-white font-bold py-3 rounded-xl text-xs transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>朱印録を保存する</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
