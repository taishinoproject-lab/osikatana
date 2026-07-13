/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Search, 
  MapPin, 
  Calendar, 
  ChevronRight, 
  Heart, 
  BookOpen, 
  MessageSquare,
  Sparkles,
  Bookmark
} from "lucide-react";
import { Sword, Exhibition, AppreciationRecord } from "../types";
import { getSwordDisplayStatus, getSwordExhibitions, getExhibitionStatus, getExhibitionSwords } from "../data";
import GoshuinGauge from "./GoshuinGauge";

interface DashboardProps {
  swords: Sword[];
  exhibitions: Exhibition[];
  followedSwords: string[];
  appreciationRecords: AppreciationRecord[];
  activePrefectures: string[];
  onTogglePrefecture: (pref: string) => void;
  onSelectSword: (sword: Sword) => void;
  onSelectExhibition: (ex: Exhibition) => void;
  onNavigateToTab: (tab: 'home' | 'swords' | 'exhibitions') => void;
}

export default function Dashboard({
  swords,
  exhibitions,
  followedSwords,
  appreciationRecords,
  activePrefectures,
  onTogglePrefecture,
  onSelectSword,
  onSelectExhibition,
  onNavigateToTab
}: DashboardProps) {
  const [localSearch, setLocalSearch] = useState("");

  // Simulated current date
  const CURRENT_DATE_STR = "2026/07/12";

  // Pre-defined popular prefectures for quick toggles
  const popularPrefectures = ["東京都", "愛知県", "福岡県", "静岡県", "長野県", "岡山県", "京都府"];

  // Calculate active exhibitions
  const activeExhibitions = exhibitions.filter(
    ex => getExhibitionStatus(ex, CURRENT_DATE_STR) === "active"
  );

  // Filter active exhibitions based on prefecture action sphere if any are selected
  const filteredActiveExhibitions = activePrefectures.length > 0
    ? activeExhibitions.filter(ex => activePrefectures.includes(ex.prefecture))
    : activeExhibitions;

  // Gather swords currently shown in these exhibitions
  const nowExhibitedSwords: { sword: Sword; exhibition: Exhibition }[] = [];
  filteredActiveExhibitions.forEach(ex => {
    const featuredSwords = getExhibitionSwords(ex);
    featuredSwords.forEach(sword => {
      // Avoid duplicate swords in the carousel/list
      if (!nowExhibitedSwords.some(item => item.sword.display_name === sword.display_name)) {
        nowExhibitedSwords.push({ sword, exhibition: ex });
      }
    });
  });

  // Handle hero search box submission
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (localSearch.trim()) {
      // Navigate to Swords tab and pre-fill search (handled at App level or by switching tabs)
      onNavigateToTab('swords');
      // Pass query upward via window dispatch or an event
      const event = new CustomEvent("swordSearchQuery", { detail: localSearch });
      window.dispatchEvent(event);
    } else {
      onNavigateToTab('swords');
    }
  };

  // Find sword details for followed list
  const followedSwordObjects = swords.filter(s => 
    followedSwords.includes(s.go || s.name)
  );

  return (
    <div className="space-y-6 pb-12">
      {/* 1. EMOTIONAL HERO SECTION */}
      <div className="relative rounded-2xl bg-gradient-to-br from-ai via-ai to-[#1b345f] text-white p-6 md:p-8 overflow-hidden shadow-md">
        {/* Subtle decorative vector background/crests */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-shui/10 rounded-full blur-2xl transform translate-x-12 -translate-y-12 pointer-events-none" />
        <div className="absolute -bottom-8 -left-8 w-36 h-36 bg-blue-900/20 rounded-full blur-xl pointer-events-none" />
        
        <div className="relative z-10 max-w-lg space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-shui/25 border border-shui/35 text-xs text-orange-200">
            <Sparkles className="w-3 h-3 text-shui" />
            <span className="font-medium tracking-wide">国宝刀剣 鑑賞ガイドアプリ</span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-white leading-tight">
            推しの刀に、<br />
            <span className="text-orange-200">会いに行こう。</span>
          </h1>
          
          <p className="text-sm text-blue-100/80 leading-relaxed font-light">
            日本が誇る国宝の日本刀が「いつ」「どこで」展示されているかをトラッキング。あなただけの鑑賞履歴を記録しましょう。
          </p>

          {/* Clean Integrated Search Bar */}
          <form onSubmit={handleSearchSubmit} className="relative mt-2">
            <input
              type="text"
              placeholder="刀剣名、刀工、所蔵元を入力..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full bg-white text-gray-800 rounded-xl pl-11 pr-24 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-shui/50 shadow-sm font-sans"
            />
            <Search className="absolute left-4 top-3.5 w-4 h-4 text-gray-400" />
            <button
              type="submit"
              className="absolute right-2 top-1.5 bottom-1.5 bg-shui hover:bg-shui-hover text-white text-xs font-bold px-4 rounded-lg transition-colors flex items-center gap-1"
            >
              探す
            </button>
          </form>
        </div>
      </div>

      {/* 2. GOSHUIN GAUGE / MINI-DASHBOARD */}
      <GoshuinGauge 
        totalCount={swords.length} 
        completedCount={new Set(appreciationRecords.map(r => r.swordName)).size} 
      />

      {/* 3. PREFECTURE ACTION-SPHERE FILTER */}
      <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-shui" />
            <h3 className="font-bold text-sm text-ai">行動圏を設定する</h3>
          </div>
          <span className="text-[11px] text-gray-400 font-medium">複数選択可能</span>
        </div>
        
        <p className="text-xs text-gray-500 leading-normal">
          よく遠征する都道府県を設定しておくと、下部の展示・刀剣リストがあなた専用に絞り込まれます。
        </p>

        <div className="flex flex-wrap gap-1.5 pt-1.5">
          {popularPrefectures.map((pref) => {
            const isSelected = activePrefectures.includes(pref);
            return (
              <button
                key={pref}
                onClick={() => onTogglePrefecture(pref)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                  isSelected
                    ? "bg-shui text-white border border-shui shadow-sm"
                    : "bg-gray-50 text-gray-600 border border-gray-200/60 hover:bg-gray-100"
                }`}
              >
                {pref}
              </button>
            );
          })}
        </div>

        {activePrefectures.length > 0 && (
          <div className="flex items-center justify-between pt-1.5 border-t border-gray-100 text-[11px] text-gray-400 font-mono">
            <span>行動圏フィルター適用中: {activePrefectures.join(", ")}</span>
            <button 
              onClick={() => popularPrefectures.forEach(p => activePrefectures.includes(p) && onTogglePrefecture(p))}
              className="text-shui hover:underline cursor-pointer"
            >
              リセット
            </button>
          </div>
        )}
      </div>

      {/* 4. ACTIVE SWORDS: いま会える推し刀 */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-4 bg-shui rounded-full" />
            <h3 className="font-serif font-bold text-base text-ai">
              {activePrefectures.length > 0 ? "📍 行動圏でいま会える推し刀" : "🔥 いま会える推し刀"}
            </h3>
          </div>
          <button 
            onClick={() => onNavigateToTab('exhibitions')}
            className="text-xs text-shui font-bold hover:underline flex items-center gap-0.5 cursor-pointer"
          >
            全展示を見る
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {nowExhibitedSwords.length === 0 ? (
          <div className="bg-washi/50 border border-dashed border-gray-200 rounded-2xl p-8 text-center text-gray-500">
            <Calendar className="w-8 h-8 text-gray-300 mx-auto mb-2" />
            <p className="text-xs font-medium">現在、設定された行動圏内での特別展はありません。</p>
            <p className="text-[10px] text-gray-400 mt-1">「行動圏」の都道府県を追加するか、全体表示に戻してください。</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {nowExhibitedSwords.slice(0, 4).map(({ sword, exhibition }) => {
              const isFollowed = followedSwords.includes(sword.go || sword.name);
              return (
                <div 
                  key={sword.display_name}
                  onClick={() => onSelectSword(sword)}
                  className="group bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <span className="text-[10px] bg-red-50 text-shui border border-red-100 px-2 py-0.5 rounded font-bold font-mono">
                        開催中
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-gray-400">
                        {isFollowed && <Heart className="w-3.5 h-3.5 fill-shui text-shui shrink-0" />}
                        <span className="font-mono text-[10px]">{sword.category}</span>
                      </div>
                    </div>

                    <h4 className="font-serif font-bold text-gray-900 group-hover:text-shui transition-colors text-base line-clamp-1">
                      {sword.go ? sword.go : sword.name}
                    </h4>
                    
                    <p className="text-[11px] text-gray-400 mt-0.5 font-sans">
                      {sword.swordsmith} • {sword.era}
                    </p>

                    <div className="mt-3 bg-washi p-2.5 rounded-xl border border-orange-100/20 text-xs space-y-1">
                      <div className="font-bold text-ai truncate flex items-center gap-1">
                        <Bookmark className="w-3 h-3 text-shui" />
                        {exhibition.title}
                      </div>
                      <div className="text-[10px] text-gray-500 flex items-center gap-1">
                        <MapPin className="w-2.5 h-2.5 text-gray-400 shrink-0" />
                        {exhibition.museum} ({exhibition.prefecture})
                      </div>
                      <div className="text-[10px] text-gray-400 flex items-center gap-1 font-mono">
                        <Calendar className="w-2.5 h-2.5 text-gray-400 shrink-0" />
                        {exhibition.start_date.substring(5)} - {exhibition.end_date.substring(5)}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-gray-50 flex items-center justify-between text-[11px] text-shui font-bold">
                    <span>刀剣の詳細情報を見る</span>
                    <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 5. FOLLOWED SWORDS (フォロー中の刀) */}
      {followedSwordObjects.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-shui fill-shui" />
              <h3 className="font-serif font-bold text-base text-ai">フォロー中の刀剣</h3>
            </div>
            <span className="text-xs text-gray-400 font-mono font-bold">
              {followedSwordObjects.length} 振
            </span>
          </div>

          <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none snap-x">
            {followedSwordObjects.map((sword) => {
              const status = getSwordDisplayStatus(sword, CURRENT_DATE_STR);
              return (
                <div
                  key={sword.display_name}
                  onClick={() => onSelectSword(sword)}
                  className="snap-start shrink-0 w-44 bg-white border border-gray-100 rounded-xl p-3 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    {status === "active" ? (
                      <span className="text-[9px] bg-red-50 text-shui px-1.5 py-0.5 rounded font-bold">展示中</span>
                    ) : status === "upcoming" ? (
                      <span className="text-[9px] bg-blue-50 text-blue-600 px-1.5 py-0.5 rounded font-bold">近日開催</span>
                    ) : (
                      <span className="text-[9px] bg-gray-50 text-gray-400 px-1.5 py-0.5 rounded font-bold">非展示</span>
                    )}
                    <span className="text-[9px] text-gray-400 font-mono">{sword.category}</span>
                  </div>
                  <h4 className="font-serif font-bold text-sm text-gray-900 truncate">
                    {sword.go || sword.name}
                  </h4>
                  <p className="text-[10px] text-gray-400 font-sans truncate">
                    {sword.swordsmith} ({sword.era})
                  </p>
                  <div className="text-[10px] text-gray-500 font-medium truncate pt-1 border-t border-gray-50 flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5 text-gray-400" />
                    {sword.usual_owner}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 6. RECENT APPRECIATION TIMELINE (コレクション履歴) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-shui" />
            <h3 className="font-serif font-bold text-base text-ai">結ばれたご縁・巡礼記録</h3>
          </div>
          <span className="text-xs text-gray-400 font-mono">
            合計 {appreciationRecords.length} 件の記録
          </span>
        </div>

        {appreciationRecords.length === 0 ? (
          <div className="bg-white border border-dashed border-gray-200 rounded-2xl p-8 text-center text-gray-400 text-xs">
            まだ鑑賞記録がありません。刀剣詳細から「会えた！」を記録するとここに登録されます。
          </div>
        ) : (
          <div className="space-y-3">
            {appreciationRecords.map((record) => (
              <div 
                key={record.id}
                className="bg-washi border border-orange-200/30 rounded-xl p-4 shadow-sm relative overflow-hidden"
              >
                {/* Simulated Stamp Badge (御朱印風) */}
                <div className="absolute right-3 top-3 w-10 h-10 border border-shui/25 rounded-full flex items-center justify-center rotate-12 pointer-events-none opacity-40">
                  <span className="text-[9px] font-bold text-shui font-serif tracking-widest scale-90">会得</span>
                </div>

                <div className="flex items-baseline justify-between mb-1">
                  <h4 className="font-serif font-bold text-ai text-sm flex items-center gap-1.5">
                    <span className="inline-block w-1.5 h-3 bg-shui rounded-sm" />
                    {record.swordGo || record.swordName}
                  </h4>
                  <span className="text-[10px] text-gray-400 font-mono">{record.date} 巡拝</span>
                </div>

                {record.exhibitionTitle && (
                  <div className="text-[11px] text-gray-500 font-medium mb-2 flex items-center gap-1">
                    <Bookmark className="w-3 h-3 text-shui/70" />
                    <span>展示：{record.exhibitionTitle}</span>
                  </div>
                )}

                <p className="text-xs text-gray-700 leading-relaxed font-sans bg-white/70 p-2.5 rounded-lg border border-gray-100">
                  {record.comment}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Note about demo data */}
      <div className="text-center pt-4 border-t border-gray-100">
        <p className="text-[10px] text-gray-400">
          ※展示イベントのデータはデモ用のサンプルであり、実在の展覧会情報とは異なる場合があります。
        </p>
      </div>
    </div>
  );
}
