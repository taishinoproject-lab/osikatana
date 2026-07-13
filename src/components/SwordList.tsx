/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Search, Heart, MapPin, Sparkles, Filter, ShieldCheck, HelpCircle } from "lucide-react";
import { Sword } from "../types";
import { getSwordDisplayStatus, getSwordExhibitions } from "../data";

interface SwordListProps {
  swords: Sword[];
  followedSwords: string[];
  onToggleFollow: (swordKey: string) => void;
  onSelectSword: (sword: Sword) => void;
}

export default function SwordList({
  swords,
  followedSwords,
  onToggleFollow,
  onSelectSword
}: SwordListProps) {
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  // Hear search queries dispatched from the Hero section
  useEffect(() => {
    const handleSearchQuery = (e: Event) => {
      const query = (e as CustomEvent).detail;
      if (query) setSearch(query);
    };
    window.addEventListener("swordSearchQuery", handleSearchQuery);
    return () => {
      window.removeEventListener("swordSearchQuery", handleSearchQuery);
    };
  }, []);

  const CURRENT_DATE_STR = "2026/07/12";

  // Categories list
  const categories = ["ALL", "太刀", "打刀", "短刀", "薙刀", "剣"];

  // Helper to get base follower counts dynamically so the demo looks populated
  const getFollowerCount = (sword: Sword) => {
    const nameStr = sword.go || sword.name;
    // Simple stable hash function to get deterministic base followers
    let hash = 0;
    for (let i = 0; i < nameStr.length; i++) {
      hash = nameStr.charCodeAt(i) + ((hash << 5) - hash);
    }
    const baseCount = Math.abs(hash % 120) + 40;
    const isFollowed = followedSwords.includes(sword.go || sword.name);
    return isFollowed ? baseCount + 1 : baseCount;
  };

  // Filter swords
  const filteredSwords = swords.filter((sword) => {
    // 1. Text Search Filter
    const matchesSearch =
      sword.name.toLowerCase().includes(search.toLowerCase()) ||
      (sword.go && sword.go.toLowerCase().includes(search.toLowerCase())) ||
      sword.swordsmith.toLowerCase().includes(search.toLowerCase()) ||
      sword.usual_owner.toLowerCase().includes(search.toLowerCase());

    // 2. Category Filter
    const matchesCategory =
      categoryFilter === "ALL" || sword.category === categoryFilter;

    // 3. Status Filter
    const status = getSwordDisplayStatus(sword, CURRENT_DATE_STR);
    const matchesStatus =
      statusFilter === "ALL" ||
      (statusFilter === "active" && status === "active") ||
      (statusFilter === "upcoming" && status === "upcoming") ||
      (statusFilter === "none" && status === "none");

    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-5 pb-12">
      {/* Search Header Section */}
      <div className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm space-y-3">
        <div className="relative">
          <input
            type="text"
            placeholder="国宝刀剣の名称、号、刀工で検索..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-gray-50 text-gray-800 rounded-xl pl-10 pr-10 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-shui/50 focus:bg-white transition-all font-sans"
          />
          <Search className="absolute left-3.5 top-3.5 w-4.5 h-4.5 text-gray-400" />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3 top-3 text-gray-400 hover:text-gray-600 text-xs font-bold"
            >
              クリア
            </button>
          )}
        </div>

        {/* Category horizontal scroll bar */}
        <div className="space-y-2">
          <div className="text-xs font-semibold text-gray-400 flex items-center gap-1.5">
            <Filter className="w-3.5 h-3.5 text-shui" />
            <span>種別で絞り込む</span>
          </div>
          <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-medium shrink-0 transition-all cursor-pointer ${
                  categoryFilter === cat
                    ? "bg-ai text-white border border-ai shadow-sm font-semibold"
                    : "bg-gray-50 text-gray-600 border border-gray-100 hover:bg-gray-100"
                }`}
              >
                {cat === "ALL" ? "すべて" : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Display Status Quick Filter Tabs */}
        <div className="pt-2 border-t border-gray-50 flex items-center gap-2">
          <span className="text-xs font-semibold text-gray-400">展示状況:</span>
          <div className="flex gap-2">
            {[
              { label: "すべて", value: "ALL" },
              { label: "開催中", value: "active" },
              { label: "近日開催", value: "upcoming" }
            ].map((tab) => (
              <button
                key={tab.value}
                onClick={() => setStatusFilter(tab.value)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium cursor-pointer ${
                  statusFilter === tab.value
                    ? "bg-shui/10 text-shui border border-shui/20 font-bold"
                    : "bg-transparent text-gray-500 hover:text-gray-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid Count */}
      <div className="flex items-center justify-between text-xs text-gray-500 font-sans px-1">
        <span>該当する国宝刀剣: <strong className="text-ai font-mono text-sm">{filteredSwords.length}</strong> 件</span>
        {(search || categoryFilter !== "ALL" || statusFilter !== "ALL") && (
          <button
            onClick={() => {
              setSearch("");
              setCategoryFilter("ALL");
              setStatusFilter("ALL");
            }}
            className="text-shui hover:underline cursor-pointer"
          >
            条件をクリアする
          </button>
        )}
      </div>

      {/* Sword Card Grid */}
      {filteredSwords.length === 0 ? (
        <div className="bg-white border border-gray-100 rounded-2xl p-12 text-center text-gray-400 text-xs">
          <HelpCircle className="w-10 h-10 text-gray-200 mx-auto mb-2" />
          該当する国宝刀剣が見つかりませんでした。違う語句で試してください。
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filteredSwords.map((sword) => {
            const key = sword.go || sword.name;
            const isFollowed = followedSwords.includes(key);
            const displayStatus = getSwordDisplayStatus(sword, CURRENT_DATE_STR);
            const followers = getFollowerCount(sword);

            return (
              <div
                key={sword.display_name}
                className="bg-white border border-gray-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
              >
                {/* Upper row: badging + heart */}
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex flex-wrap gap-1 items-center">
                    {/* Status Badge */}
                    {displayStatus === "active" ? (
                      <span className="text-[10px] bg-red-50 text-shui border border-red-100 px-2 py-0.5 rounded font-bold font-mono">
                        開催中
                      </span>
                    ) : displayStatus === "upcoming" ? (
                      <span className="text-[10px] bg-blue-50 text-blue-600 border border-blue-100 px-2 py-0.5 rounded font-bold font-mono">
                        近日開催
                      </span>
                    ) : (
                      <span className="text-[10px] bg-gray-50 text-gray-400 border border-gray-100 px-2 py-0.5 rounded font-medium font-mono">
                        展示予定なし
                      </span>
                    )}

                    {/* Designation Badge */}
                    <span className="text-[10px] bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded font-bold font-mono flex items-center gap-0.5">
                      <ShieldCheck className="w-2.5 h-2.5" />
                      {sword.designation}
                    </span>
                  </div>

                  {/* Follow Heart Button */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleFollow(key);
                    }}
                    className="p-1.5 rounded-full hover:bg-gray-50 transition-colors cursor-pointer group flex items-center gap-1 text-xs"
                    title={isFollowed ? "フォロー解除" : "お気に入りフォロー"}
                  >
                    <Heart
                      className={`w-4.5 h-4.5 transition-all ${
                        isFollowed
                          ? "fill-shui text-shui scale-110"
                          : "text-gray-300 group-hover:text-shui"
                      }`}
                    />
                    <span className={`font-mono font-medium text-[10px] ${isFollowed ? "text-shui" : "text-gray-400"}`}>
                      {followers}
                    </span>
                  </button>
                </div>

                {/* Sword Typography Information */}
                <div 
                  onClick={() => onSelectSword(sword)}
                  className="cursor-pointer space-y-1.5 flex-1"
                >
                  <div className="flex items-baseline gap-1.5">
                    <h3 className="font-serif font-bold text-gray-950 text-lg leading-tight hover:text-shui transition-colors">
                      {sword.go ? sword.go : sword.name}
                    </h3>
                  </div>

                  {sword.go && (
                    <div className="text-xs text-gray-400 italic">
                      正式名: {sword.name}
                    </div>
                  )}

                  <div className="text-xs text-gray-500 font-sans grid grid-cols-2 gap-x-2 gap-y-1 pt-1.5">
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold block">刀工</span>
                      <span className="text-gray-700 font-medium">{sword.swordsmith}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-gray-400 font-bold block">時代</span>
                      <span className="text-gray-700 font-medium">{sword.era}</span>
                    </div>
                  </div>
                </div>

                {/* Usual Owner Section */}
                <div 
                  onClick={() => onSelectSword(sword)}
                  className="mt-4 pt-3 border-t border-gray-50 flex items-center justify-between text-xs cursor-pointer group"
                >
                  <div className="flex items-center gap-1.5 text-gray-500 truncate">
                    <MapPin className="w-3.5 h-3.5 text-gray-400 shrink-0" />
                    <span className="truncate text-[11px] font-medium">{sword.usual_owner} ({sword.usual_owner_prefecture})</span>
                  </div>
                  <span className="text-shui hover:underline text-[10px] font-bold shrink-0 flex items-center">
                    詳細
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
