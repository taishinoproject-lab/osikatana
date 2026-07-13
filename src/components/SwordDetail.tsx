/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ArrowLeft, 
  Heart, 
  MapPin, 
  Calendar, 
  ShieldCheck, 
  Compass, 
  CheckCircle2, 
  X, 
  MessageSquare,
  Sparkles,
  Link
} from "lucide-react";
import { Sword, Exhibition, AppreciationRecord } from "../types";
import { getSwordDisplayStatus, getSwordExhibitions, getExhibitionStatus } from "../data";

interface SwordDetailProps {
  sword: Sword;
  exhibitions: Exhibition[];
  followedSwords: string[];
  appreciationRecords: AppreciationRecord[];
  onToggleFollow: (swordKey: string) => void;
  onAddAppreciation: (record: Omit<AppreciationRecord, "id">) => void;
  onBack: () => void;
  onSelectExhibition: (ex: Exhibition) => void;
}

export default function SwordDetail({
  sword,
  exhibitions,
  followedSwords,
  appreciationRecords,
  onToggleFollow,
  onAddAppreciation,
  onBack,
  onSelectExhibition
}: SwordDetailProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appreciationDate, setAppreciationDate] = useState("2026-07-12");
  const [appreciationComment, setAppreciationComment] = useState("");
  const [selectedExTitle, setSelectedExTitle] = useState("");

  const CURRENT_DATE_STR = "2026/07/12";
  const swordKey = sword.go || sword.name;
  const isFollowed = followedSwords.includes(swordKey);

  // Find exhibitions featuring this sword
  const swordExhibitions = getSwordExhibitions(sword);
  const displayStatus = getSwordDisplayStatus(sword, CURRENT_DATE_STR);

  // Filter out relevant exhibition for default pre-selection
  const activeExhibition = swordExhibitions.find(
    ex => getExhibitionStatus(ex, CURRENT_DATE_STR) === "active"
  );

  // Check if user has already appreciated this sword
  const matchingRecords = appreciationRecords.filter(r => r.swordName === sword.name || (sword.go && r.swordGo === sword.go));
  const isAlreadyAppreciated = matchingRecords.length > 0;

  const handleOpenAppreciationModal = () => {
    // Pre-fill fields
    setAppreciationDate("2026-07-12");
    setAppreciationComment("");
    // Default to the active exhibition title if there is one
    if (activeExhibition) {
      setSelectedExTitle(activeExhibition.title);
    } else if (swordExhibitions.length > 0) {
      setSelectedExTitle(swordExhibitions[0].title);
    } else {
      setSelectedExTitle("常設展示 / 一般公開");
    }
    setIsModalOpen(true);
  };

  const handleSaveAppreciation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!appreciationComment.trim()) return;

    onAddAppreciation({
      swordName: sword.name,
      swordGo: sword.go || undefined,
      date: appreciationDate,
      comment: appreciationComment.substring(0, 1000),
      exhibitionTitle: selectedExTitle || undefined
    });

    setIsModalOpen(false);
    setAppreciationComment("");
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Navigation / Back Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 text-xs text-ai font-bold hover:text-shui transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>一覧へ戻る</span>
        </button>

        <button
          onClick={() => onToggleFollow(swordKey)}
          className="flex items-center gap-1 text-xs text-ai border border-gray-200 bg-white hover:bg-gray-50 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
        >
          <Heart className={`w-4 h-4 ${isFollowed ? "fill-shui text-shui" : "text-gray-400"}`} />
          <span>{isFollowed ? "お気に入り解除" : "お気に入り追加"}</span>
        </button>
      </div>

      {/* Hero Header Section */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4 relative overflow-hidden">
        {/* Subtle decorative background watermarks */}
        <div className="absolute right-0 bottom-0 w-32 h-32 bg-shui/5 rounded-full blur-xl pointer-events-none" />

        <div className="space-y-2">
          <div className="flex flex-wrap gap-2 items-center">
            {/* Status Badge */}
            {displayStatus === "active" ? (
              <span className="text-[10px] bg-red-50 text-shui border border-red-100 px-2.5 py-0.5 rounded font-bold font-mono">
                現在、特別展で展示中
              </span>
            ) : displayStatus === "upcoming" ? (
              <span className="text-[10px] bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-0.5 rounded font-bold font-mono">
                近日展示予定あり
              </span>
            ) : (
              <span className="text-[10px] bg-gray-50 text-gray-500 border border-gray-200 px-2.5 py-0.5 rounded font-medium font-mono">
                通常所蔵先にて保管（特別展予定なし）
              </span>
            )}

            <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded font-bold font-mono flex items-center gap-0.5">
              <ShieldCheck className="w-3.5 h-3.5" />
              {sword.designation}
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-950 tracking-tight leading-tight">
            {sword.go ? sword.go : sword.name}
          </h2>

          {sword.go && (
            <p className="text-xs text-gray-500 font-sans">
              <strong className="text-gray-700">登録名称:</strong> {sword.name}
            </p>
          )}
        </div>

        {/* Master Detail Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gray-100 text-xs">
          <div className="bg-washi/45 p-3 rounded-xl border border-gray-50">
            <span className="text-[10px] text-gray-400 font-bold block mb-0.5">刀工 (作者)</span>
            <span className="text-ai font-bold text-sm">{sword.swordsmith}</span>
          </div>

          <div className="bg-washi/45 p-3 rounded-xl border border-gray-50">
            <span className="text-[10px] text-gray-400 font-bold block mb-0.5">区分 (種別)</span>
            <span className="text-gray-800 font-medium text-sm">{sword.category}</span>
          </div>

          <div className="bg-washi/45 p-3 rounded-xl border border-gray-50">
            <span className="text-[10px] text-gray-400 font-bold block mb-0.5">作製時代</span>
            <span className="text-gray-800 font-medium text-sm">{sword.era}</span>
          </div>

          <div className="bg-washi/45 p-3 rounded-xl border border-gray-50">
            <span className="text-[10px] text-gray-400 font-bold block mb-0.5">指定区分</span>
            <span className="text-shui font-bold text-sm">{sword.designation}</span>
          </div>
        </div>

        {/* Usual Location Info */}
        <div className="bg-gray-50 p-3.5 rounded-xl border border-gray-100/60 flex items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-gray-400 shrink-0" />
            <div>
              <span className="text-[10px] text-gray-400 font-bold block">通常所蔵先 / 保管元</span>
              <span className="text-gray-800 font-semibold">{sword.usual_owner}</span>
            </div>
          </div>
          <span className="bg-white px-2 py-1 rounded border border-gray-100 font-medium text-[10px] text-gray-500">
            {sword.usual_owner_prefecture}
          </span>
        </div>

        {/* Action button: Meet! "会えた！" */}
        <div className="pt-2">
          {isAlreadyAppreciated ? (
            <div className="space-y-2">
              <div className="bg-emerald-50 text-emerald-800 rounded-xl p-3.5 border border-emerald-100 flex items-center gap-2.5 text-xs">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <span className="font-bold block">巡礼登録済みです（一期一会）</span>
                  <span className="text-emerald-700 text-[10px] block mt-0.5">
                    すでに鑑賞記録を logging しています。追加の思い出を記録することも可能です。
                  </span>
                </div>
              </div>
              <button
                onClick={handleOpenAppreciationModal}
                className="w-full bg-shui/10 hover:bg-shui/15 text-shui font-bold py-3 px-4 rounded-xl text-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                追加の鑑賞感想を記録する
              </button>
            </div>
          ) : (
            <button
              onClick={handleOpenAppreciationModal}
              className="w-full bg-shui hover:bg-shui-hover text-white font-bold py-3.5 px-4 rounded-xl text-xs transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer"
            >
              <Compass className="w-4 h-4 text-orange-100" />
              <span>「会えた！」を記録する</span>
            </button>
          )}
        </div>
      </div>

      {/* Exhibitions Timeline & Related Event Details */}
      <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
          <Calendar className="w-4.5 h-4.5 text-shui" />
          <h3 className="font-serif font-bold text-base text-ai">現在の展示イベント状況</h3>
        </div>

        {swordExhibitions.length === 0 ? (
          <div className="text-center py-6 text-gray-400 text-xs space-y-1">
            <p className="font-semibold">現在、告知されている特別展イベントはありません。</p>
            <p className="text-[11px] text-gray-400">通常所蔵先（{sword.usual_owner}）での常設展示・一般公開情報をご確認ください。</p>
          </div>
        ) : (
          <div className="space-y-4">
            <p className="text-xs text-gray-500">この国宝刀剣が出品される展覧会スケジュールです：</p>
            
            <div className="space-y-4">
              {swordExhibitions.map((ex) => {
                const status = getExhibitionStatus(ex, CURRENT_DATE_STR);
                return (
                  <div
                    key={ex.id}
                    onClick={() => onSelectExhibition(ex)}
                    className="group border border-gray-100 hover:border-shui/25 rounded-xl p-4 bg-gray-50/50 hover:bg-white transition-all cursor-pointer relative"
                  >
                    <div className="flex items-start justify-between gap-2 mb-2">
                      {status === "active" ? (
                        <span className="text-[9px] bg-red-100 text-shui border border-red-200 px-2 py-0.5 rounded font-bold font-mono">
                          開催中
                        </span>
                      ) : (
                        <span className="text-[9px] bg-blue-100 text-blue-700 border border-blue-200 px-2 py-0.5 rounded font-bold font-mono">
                          近日開催
                        </span>
                      )}
                      
                      <span className="text-[10px] text-gray-400 font-medium">
                        {ex.prefecture}
                      </span>
                    </div>

                    <h4 className="font-serif font-bold text-gray-950 text-sm group-hover:text-shui transition-colors">
                      {ex.title}
                    </h4>

                    <div className="mt-2 grid grid-cols-2 gap-2 text-[11px] text-gray-500 font-sans">
                      <div>
                        <span className="text-[9px] text-gray-400 block font-bold">館名 / 会場</span>
                        <span className="font-medium text-gray-700">{ex.museum}</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-gray-400 block font-bold">会期</span>
                        <span className="font-mono text-gray-700">{ex.start_date} - {ex.end_date}</span>
                      </div>
                    </div>

                    <div className="mt-3 pt-2 border-t border-gray-100/50 flex items-center justify-end text-[10px] text-shui font-bold">
                      <span>展覧会詳細・出品リスト</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Historical logs of appreciation by the user for this specific sword */}
      {matchingRecords.length > 0 && (
        <div className="bg-washi border border-orange-200/20 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 border-b border-orange-200/30 pb-3">
            <MessageSquare className="w-4.5 h-4.5 text-shui" />
            <h3 className="font-serif font-bold text-base text-ai">この刀の鑑賞記録</h3>
          </div>

          <div className="space-y-3">
            {matchingRecords.map((record) => (
              <div key={record.id} className="bg-white/90 p-4 rounded-xl border border-orange-100/30 space-y-2">
                <div className="flex items-center justify-between text-[11px] text-gray-400 font-mono">
                  <span>鑑賞日: {record.date}</span>
                  {record.exhibitionTitle && <span className="text-shui">展示会期同行</span>}
                </div>
                {record.exhibitionTitle && (
                  <div className="text-[11px] text-gray-600 font-bold bg-gray-50 px-2.5 py-1 rounded">
                    場所：{record.exhibitionTitle}
                  </div>
                )}
                <p className="text-xs text-gray-700 leading-relaxed font-sans">{record.comment}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ==================== 6. SLIDE-UP DRAWERS / MODALS ("会えた！" RECORD FORM) ==================== */}
      {isModalOpen && (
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
                  「{sword.go || sword.name}」に会えた記録
                </h3>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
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
                  出会った展示会（該当する場合）
                </label>
                <select
                  value={selectedExTitle}
                  onChange={(e) => setSelectedExTitle(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-shui/50 focus:bg-white transition-all font-sans"
                >
                  {activeExhibition && (
                    <option value={activeExhibition.title}>【開催中】{activeExhibition.title}</option>
                  )}
                  {swordExhibitions
                    .filter(ex => ex.id !== activeExhibition?.id)
                    .map(ex => (
                      <option key={ex.id} value={ex.title}>{ex.title}</option>
                    ))}
                  <option value="常設展示 / 一般公開">常設展示 / 一般公開 (通常所蔵先)</option>
                  <option value="その他保管施設での特別鑑賞">その他保管施設での特別鑑賞</option>
                </select>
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
                  onChange={(e) => setAppreciationComment(e.target.value)}
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-xs focus:outline-none focus:ring-2 focus:ring-shui/50 focus:bg-white transition-all font-sans leading-relaxed"
                />
              </div>

              {/* Decorative paper background guidelines */}
              <p className="text-[10px] text-gray-400 italic leading-normal">
                ※保存すると、ホーム画面の「国宝達成率」にカウントされ、御朱印風のログマークとともにあなたのコレクション記録（巡礼録）に登録されます。
              </p>

              {/* Action buttons inside drawer */}
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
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
