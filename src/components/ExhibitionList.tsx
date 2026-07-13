/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Search, MapPin, Calendar, Compass, ShieldCheck, ChevronRight, Bookmark } from "lucide-react";
import { Exhibition, Sword } from "../types";
import { getExhibitionStatus, getExhibitionSwords } from "../data";

interface ExhibitionListProps {
  exhibitions: Exhibition[];
  swords: Sword[];
  onSelectExhibition: (exhibition: Exhibition) => void;
}

export default function ExhibitionList({
  exhibitions,
  swords,
  onSelectExhibition
}: ExhibitionListProps) {
  const [subTab, setSubTab] = useState<'active' | 'upcoming'>('active');
  const [prefFilter, setPrefFilter] = useState<string>("ALL");
  const [keyword, setKeyword] = useState<string>("");

  const CURRENT_DATE_STR = "2026/07/12";

  // Gather unique prefectures from exhibitions
  const prefectures = Array.from(new Set(exhibitions.map(ex => ex.prefecture))).sort();

  // Filter and sort exhibitions
  const filteredExhibitions = exhibitions.filter((ex) => {
    // 1. Tab Status (Active vs. Upcoming)
    const status = getExhibitionStatus(ex, CURRENT_DATE_STR);
    const matchesStatus = subTab === 'active' ? status === 'active' : status === 'upcoming';

    // 2. Prefecture Filter
    const matchesPref = prefFilter === "ALL" || ex.prefecture === prefFilter;

    // 3. Keyword search
    const matchesKeyword = keyword === "" || 
      ex.title.toLowerCase().includes(keyword.toLowerCase()) ||
      ex.museum.toLowerCase().includes(keyword.toLowerCase()) ||
      ex.swords.some(s => s.toLowerCase().includes(keyword.toLowerCase()));

    return matchesStatus && matchesPref && matchesKeyword;
  });

  return (
    <div className="space-y-5 pb-12">
      {/* Upper Tab Switches & Filters */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm space-y-4">
        {/* Toggle between Active (開催中) and Upcoming (開催予定) */}
        <div className="flex bg-gray-100 p-1 rounded-xl">
          <button
            onClick={() => setSubTab('active')}
            className={`w-1/2 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              subTab === 'active'
                ? "bg-white text-shui shadow-sm"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            <Compass className="w-4 h-4" />
            <span>現在開催中の展示</span>
            <span className="bg-shui/10 text-shui text-[10px] px-1.5 py-0.5 rounded-full font-mono">
              {exhibitions.filter(e => getExhibitionStatus(e, CURRENT_DATE_STR) === 'active').length}
            </span>
          </button>
          
          <button
            onClick={() => setSubTab('upcoming')}
            className={`w-1/2 py-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              subTab === 'upcoming'
                ? "bg-white text-ai shadow-sm"
                : "text-gray-500 hover:text-gray-800"
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>開催予定の展示</span>
            <span className="bg-ai/10 text-ai text-[10px] px-1.5 py-0.5 rounded-full font-mono">
              {exhibitions.filter(e => getExhibitionStatus(e, CURRENT_DATE_STR) === 'upcoming').length}
            </span>
          </button>
        </div>

        {/* Inputs & Dropdowns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="relative">
            <input
              type="text"
              placeholder="展覧会名、館名、出品刀で検索..."
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              className="w-full bg-gray-50 text-gray-800 rounded-xl pl-9 pr-4 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-shui/50 focus:bg-white transition-all font-sans"
            />
            <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
          </div>

          <div className="relative">
            <select
              value={prefFilter}
              onChange={(e) => setPrefFilter(e.target.value)}
              className="w-full bg-gray-50 text-gray-800 rounded-xl pl-9 pr-8 py-2.5 text-xs focus:outline-none focus:ring-2 focus:ring-shui/50 focus:bg-white transition-all font-sans cursor-pointer appearance-none"
            >
              <option value="ALL">すべての都道府県で絞り込み</option>
              {prefectures.map((pref) => (
                <option key={pref} value={pref}>
                  {pref}
                </option>
              ))}
            </select>
            <MapPin className="absolute left-3 top-3 w-4 h-4 text-gray-400 pointer-events-none" />
            <div className="absolute right-3 top-3.5 w-0 h-0 border-t-4 border-t-gray-500 border-x-4 border-x-transparent pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Grid count display */}
      <div className="flex items-center justify-between text-xs text-gray-500 px-1 font-sans">
        <span>
          該当する展示イベント: <strong className="text-ai font-mono text-sm">{filteredExhibitions.length}</strong> 件
        </span>
        {(prefFilter !== "ALL" || keyword !== "") && (
          <button
            onClick={() => {
              setPrefFilter("ALL");
              setKeyword("");
            }}
            className="text-shui hover:underline cursor-pointer"
          >
            条件リセット
          </button>
        )}
      </div>

      {/* Exhibitions Card List */}
      {filteredExhibitions.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center text-gray-400 text-xs">
          指定された条件に一致する特別展示イベントが見つかりませんでした。
        </div>
      ) : (
        <div className="space-y-4">
          {filteredExhibitions.map((ex) => {
            const featuredSwords = getExhibitionSwords(ex);
            const status = getExhibitionStatus(ex, CURRENT_DATE_STR);

            return (
              <div
                key={ex.id}
                onClick={() => onSelectExhibition(ex)}
                className="group bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md hover:border-shui/25 transition-all cursor-pointer space-y-3.5"
              >
                <div className="flex flex-col sm:flex-row gap-4">
                  {ex.imageUrl && (
                    <div className="w-full sm:w-28 sm:h-36 shrink-0 rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                      <img src={ex.imageUrl} alt={ex.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                  )}
                  <div className="flex-1 space-y-3.5">
                    <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    {status === "active" ? (
                      <span className="text-[10px] bg-red-50 text-shui border border-red-100 px-2 py-0.5 rounded font-bold font-mono">
                        開催中
                      </span>
                    ) : (
                      <span className="text-[10px] bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded font-bold font-mono">
                        近日開催
                      </span>
                    )}
                    <span className="text-[10px] bg-gray-100 text-gray-600 px-2 py-0.5 rounded font-mono font-medium">
                      {ex.prefecture}
                    </span>
                  </div>

                  {/* Count of national treasures inside */}
                  {featuredSwords.length > 0 && (
                    <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-100 px-2 py-0.5 rounded-full font-bold font-serif flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-700" />
                      <span>国宝 {featuredSwords.length}振出品</span>
                    </span>
                  )}
                </div>

                <div className="space-y-1">
                  <h3 className="font-serif font-bold text-gray-950 text-base group-hover:text-shui transition-colors leading-tight">
                    {ex.title}
                  </h3>
                  
                  <div className="flex items-center gap-1 text-xs text-gray-500 font-sans">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span>{ex.museum}</span>
                  </div>
                </div>

                <div className="bg-washi/50 p-2.5 rounded-xl border border-orange-100/10 flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-gray-400" />
                    <span className="font-mono text-[11px]">{ex.start_date} ~ {ex.end_date}</span>
                  </div>
                  
                  {/* Miniature list of key swords featured */}
                  <div className="flex items-center gap-1 truncate max-w-xs">
                    <Bookmark className="w-3.5 h-3.5 text-shui/60" />
                    <span className="truncate text-[11px]">
                      出品：{featuredSwords.map(s => s.go || s.name).join(", ")}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-50 flex items-center justify-between text-[11px] text-shui font-bold">
                  <span>展覧会場への詳細＆出展作品</span>
                  <ChevronRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            </div>
            </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
