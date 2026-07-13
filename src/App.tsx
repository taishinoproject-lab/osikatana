/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Compass, BookOpen, Calendar, Sparkles, Share2, HelpCircle } from "lucide-react";
import { SWORDS_DATA, EXHIBITIONS_DATA } from "./data";
import { Sword, Exhibition, AppreciationRecord } from "./types";
import Dashboard from "./components/Dashboard";
import SwordList from "./components/SwordList";
import SwordDetail from "./components/SwordDetail";
import ExhibitionList from "./components/ExhibitionList";
import ExhibitionDetail from "./components/ExhibitionDetail";
import Navigation from "./components/Navigation";

export default function App() {
  // Navigation / Router States
  const [currentTab, setCurrentTab] = useState<'home' | 'swords' | 'exhibitions' | 'sword-detail' | 'exhibition-detail'>('home');
  const [selectedSword, setSelectedSword] = useState<Sword | null>(null);
  const [selectedExhibition, setSelectedExhibition] = useState<Exhibition | null>(null);
  const [navigationHistory, setNavigationHistory] = useState<typeof currentTab[]>(['home']);

  // Dynamic Follow & Appreciation records with localStorage persistence
  const [followedSwords, setFollowedSwords] = useState<string[]>([]);
  const [appreciationRecords, setAppreciationRecords] = useState<AppreciationRecord[]>([]);
  const [activePrefectures, setActivePrefectures] = useState<string[]>(["東京都", "愛知県"]); // Preset 2 prefecture action spheres

  // Success Notification state
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  // Seed Initial State
  useEffect(() => {
    // 1. Follows Seed
    const savedFollows = localStorage.getItem("oshigatana_followed");
    if (savedFollows) {
      setFollowedSwords(JSON.parse(savedFollows));
    } else {
      const initialFollows = ["三日月宗近", "へし切長谷部", "山鳥毛"];
      setFollowedSwords(initialFollows);
      localStorage.setItem("oshigatana_followed", JSON.stringify(initialFollows));
    }

    // 2. Appreciation Records Seed (Ensuring exactly 13% initial achievement: 3 / 23 swords)
    const savedApprec = localStorage.getItem("oshigatana_apprec");
    if (savedApprec) {
      setAppreciationRecords(JSON.parse(savedApprec));
    } else {
      const initialRecords: AppreciationRecord[] = [
        {
          id: "rec-1",
          swordName: "太刀 銘三条",
          swordGo: "三日月宗近",
          date: "2026-07-02",
          comment: "天下五剣の中でも、最も美しいと評される一振。刃文の打ち除けが三日月の形に連なり、薄暗い展示室でも言葉にできない妖艶な輝きを放っていました。通常所蔵先である東京国立博物館にて鑑賞。一生の思い出です。",
          exhibitionTitle: "特別展「名刀の輝き〜国宝・三日月宗近〜」"
        },
        {
          id: "rec-2",
          swordName: "太刀 銘備前国包平作",
          swordGo: "大包平",
          date: "2026-07-05",
          comment: "日本刀の最高傑作、最高峰。圧倒的な体配と堂々たる姿。実際に展示室に入った瞬間、他を圧倒する豪壮な刀身に目が奪われました。まさに「刀剣の横綱」と呼ばれるに相応しい名刀です。",
          exhibitionTitle: "企画展「日本の美・名工の技」"
        },
        {
          id: "rec-3",
          swordName: "短刀 銘吉光",
          swordGo: "厚藤四郎",
          date: "2026-07-08",
          comment: "粟田口吉光の手による、国宝の短刀。名和鍛冶が誇る肉厚で引き締まった姿、緻密な地肌。小振りでありながら、武家が愛した実用と美の極みが詰め込まれています。東京国立博物館の特別公開にて巡礼。",
          exhibitionTitle: "特別展「名刀の輝き〜国宝・三日月宗近〜」"
        }
      ];
      setAppreciationRecords(initialRecords);
      localStorage.setItem("oshigatana_apprec", JSON.stringify(initialRecords));
    }
  }, []);

  // Update localStorage when state changes
  const updateFollowed = (newFollows: string[]) => {
    setFollowedSwords(newFollows);
    localStorage.setItem("oshigatana_followed", JSON.stringify(newFollows));
  };

  const updateAppreciations = (newRecords: AppreciationRecord[]) => {
    setAppreciationRecords(newRecords);
    localStorage.setItem("oshigatana_apprec", JSON.stringify(newRecords));
  };

  // 1. Follow toggler
  const handleToggleFollow = (swordKey: string) => {
    let updated: string[];
    if (followedSwords.includes(swordKey)) {
      updated = followedSwords.filter(k => k !== swordKey);
      triggerToast(`「${swordKey}」のフォローを解除しました。`);
    } else {
      updated = [...followedSwords, swordKey];
      triggerToast(`「${swordKey}」をフォローに登録しました！`);
    }
    updateFollowed(updated);
  };

  // 2. Add Appreciation Record
  const handleAddAppreciation = (record: Omit<AppreciationRecord, "id">) => {
    const newRecord: AppreciationRecord = {
      ...record,
      id: `rec-${Date.now()}`
    };
    
    const updated = [newRecord, ...appreciationRecords];
    updateAppreciations(updated);

    const swordDisplayName = record.swordGo || record.swordName;
    triggerToast(`✨「${swordDisplayName}」の巡礼印（鑑賞記録）を朱印帳に登録しました！`);
  };

  // 3. Action sphere Prefecture toggler
  const handleTogglePrefecture = (pref: string) => {
    if (activePrefectures.includes(pref)) {
      setActivePrefectures(activePrefectures.filter(p => p !== pref));
    } else {
      setActivePrefectures([...activePrefectures, pref]);
    }
  };

  // Helper for floating notifications
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 4000);
  };

  // Router wrapper navigation functions
  const navigateTo = (tab: typeof currentTab) => {
    setNavigationHistory(prev => [...prev, tab]);
    setCurrentTab(tab);
  };

  const navigateBack = () => {
    if (navigationHistory.length > 1) {
      const copy = [...navigationHistory];
      copy.pop(); // remove current
      const prev = copy[copy.length - 1];
      setNavigationHistory(copy);
      setCurrentTab(prev);
    } else {
      setCurrentTab('home');
      setNavigationHistory(['home']);
    }
  };

  const handleTabClick = (tab: 'home' | 'swords' | 'exhibitions') => {
    setCurrentTab(tab);
    setNavigationHistory([tab]);
  };

  const selectSwordDetail = (sword: Sword) => {
    setSelectedSword(sword);
    navigateTo('sword-detail');
  };

  const selectExhibitionDetail = (ex: Exhibition) => {
    setSelectedExhibition(ex);
    navigateTo('exhibition-detail');
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans antialiased text-gray-800">
      {/* Centralized Premium App Container (PC constraints + Smartphone-first styling) */}
      <div className="max-w-xl md:max-w-2xl mx-auto bg-white min-h-screen shadow-xl pb-24 relative flex flex-col justify-between">
        
        {/* UPPER PRIMARY NAV HEADER */}
        <div>
          <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-gray-100 py-3.5 px-5 flex items-center justify-between z-30 shadow-sm">
            <div className="flex items-center gap-2">
              <div className="bg-shui/10 p-1.5 rounded-lg text-shui">
                <Compass className="w-5.5 h-5.5 stroke-[2.5]" />
              </div>
              <div>
                <h1 className="font-serif font-black tracking-tight text-ai text-lg leading-none">
                  推し刀コンパス
                </h1>
                <span className="text-[9px] font-mono font-medium tracking-widest text-shui block mt-0.5 uppercase">
                  Oshigatana Compass
                </span>
              </div>
            </div>

            {/* Quick action: Share Demo */}
            <button
              onClick={() => triggerToast("🔗 アプリのデモURLをコピーしました（模擬）")}
              className="p-2 text-gray-400 hover:text-ai hover:bg-gray-50 rounded-xl transition-all cursor-pointer"
              title="URLを共有する"
            >
              <Share2 className="w-4.5 h-4.5" />
            </button>
          </header>

          {/* MAIN APPLICATION VIEW PORT */}
          <main className="p-5">
            {currentTab === 'home' && (
              <Dashboard
                swords={SWORDS_DATA}
                exhibitions={EXHIBITIONS_DATA}
                followedSwords={followedSwords}
                appreciationRecords={appreciationRecords}
                activePrefectures={activePrefectures}
                onTogglePrefecture={handleTogglePrefecture}
                onSelectSword={selectSwordDetail}
                onSelectExhibition={selectExhibitionDetail}
                onNavigateToTab={handleTabClick}
              />
            )}

            {currentTab === 'swords' && (
              <SwordList
                swords={SWORDS_DATA}
                followedSwords={followedSwords}
                onToggleFollow={handleToggleFollow}
                onSelectSword={selectSwordDetail}
              />
            )}

            {currentTab === 'sword-detail' && selectedSword && (
              <SwordDetail
                sword={selectedSword}
                exhibitions={EXHIBITIONS_DATA}
                followedSwords={followedSwords}
                appreciationRecords={appreciationRecords}
                onToggleFollow={handleToggleFollow}
                onAddAppreciation={handleAddAppreciation}
                onBack={navigateBack}
                onSelectExhibition={selectExhibitionDetail}
              />
            )}

            {currentTab === 'exhibitions' && (
              <ExhibitionList
                exhibitions={EXHIBITIONS_DATA}
                swords={SWORDS_DATA}
                onSelectExhibition={selectExhibitionDetail}
              />
            )}

            {currentTab === 'exhibition-detail' && selectedExhibition && (
              <ExhibitionDetail
                exhibition={selectedExhibition}
                swords={SWORDS_DATA}
                followedSwords={followedSwords}
                appreciationRecords={appreciationRecords}
                onToggleFollow={handleToggleFollow}
                onAddAppreciation={handleAddAppreciation}
                onBack={navigateBack}
                onSelectSword={selectSwordDetail}
              />
            )}
          </main>
        </div>

        {/* BOTTOM ERGONOMIC TAB NAVIGATION */}
        <Navigation currentTab={currentTab} onTabChange={handleTabClick} />

        {/* FLOATING SYSTEM TOAST/ALERTS */}
        {showToast && (
          <div className="fixed bottom-24 left-1/2 -translate-x-1/2 bg-ai text-white rounded-2xl px-5 py-3.5 text-xs text-center shadow-2xl z-50 animate-bounce max-w-sm flex items-center gap-2.5 font-medium border border-blue-900/40">
            <Sparkles className="w-4 h-4 text-orange-200 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </div>
  );
}
