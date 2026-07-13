/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Award, CheckCircle, Flame, Sparkles } from "lucide-react";

interface GoshuinGaugeProps {
  totalCount: number;
  completedCount: number;
}

export default function GoshuinGauge({ totalCount, completedCount }: GoshuinGaugeProps) {
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  
  // SVG Circle parameters for smooth radial progress
  const radius = 56;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative bg-white border border-gray-100 rounded-2xl shadow-sm p-6 overflow-hidden">
      {/* Decorative Traditional Japanese Corner Patterns */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-shui/15 rounded-tl-xl pointer-events-none" />
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-shui/15 rounded-tr-xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-shui/15 rounded-bl-xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-shui/15 rounded-br-xl pointer-events-none" />

      {/* Title with Traditional Stamp Feel */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <span className="inline-block w-2.5 h-4 bg-shui rounded-sm" />
          <h3 className="font-serif font-bold text-lg text-ai">御朱印帳風・国宝巡礼録</h3>
        </div>
        <div className="bg-shui/5 px-2.5 py-1 rounded-md flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-shui" />
          <span className="text-[11px] font-medium text-shui font-mono">一期一会</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Circle Gauge Section */}
        <div className="md:col-span-5 flex flex-col items-center justify-center relative py-2">
          <div className="relative w-36 h-36 flex items-center justify-center">
            {/* Background Circle with Washi Look */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                className="text-gray-100"
                strokeWidth={stroke}
                stroke="currentColor"
                fill="transparent"
                r={normalizedRadius}
                cx="72"
                cy="72"
              />
              <circle
                className="text-shui transition-all duration-1000 ease-out"
                strokeWidth={stroke}
                strokeDasharray={circumference + " " + circumference}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r={normalizedRadius}
                cx="72"
                cy="72"
              />
            </svg>
            
            {/* Centered Percentage & Count */}
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-serif font-bold text-shui font-mono tracking-tighter">
                {percentage}%
              </span>
              <span className="text-[10px] font-medium text-gray-400 mt-0.5 tracking-wider">
                達成率
              </span>
            </div>

            {/* Simulated Vermilion Seal (朱印) in background of the circle */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <div className="w-24 h-24 border-4 border-shui rounded-full rotate-12 flex items-center justify-center font-serif text-xl font-bold text-shui">
                国宝巡礼
              </div>
            </div>
          </div>
        </div>

        {/* Status Breakdown Section */}
        <div className="md:col-span-7 space-y-4">
          <div className="space-y-1">
            <div className="text-xs text-gray-400 font-medium">現在の巡礼状況</div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-2xl font-serif font-bold text-ai font-mono">{completedCount}</span>
              <span className="text-sm text-gray-500 font-serif">/</span>
              <span className="text-sm font-medium text-gray-500 font-mono">{totalCount} 振</span>
              <span className="text-xs text-gray-400 ml-2">（国宝登録刀剣）</span>
            </div>
          </div>

          {/* Mini Milestones/Benefits */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="bg-washi border border-orange-100/40 rounded-xl p-2.5 flex items-start gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-gray-700">巡礼ランク</div>
                <div className="text-[10px] text-gray-500 font-medium">
                  {completedCount >= 10 ? "皆伝" : completedCount >= 5 ? "目録" : "初学者"}
                </div>
              </div>
            </div>
            <div className="bg-washi border border-orange-100/40 rounded-xl p-2.5 flex items-start gap-2">
              <Flame className="w-4 h-4 text-shui shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-gray-700">お気に入り</div>
                <div className="text-[10px] text-gray-500 font-medium">随時更新中</div>
              </div>
            </div>
          </div>

          {/* Inspirational Text */}
          <p className="text-xs text-gray-500 leading-relaxed italic border-l-2 border-shui/30 pl-3">
            {completedCount === 0
              ? "「推し刀コンパス」を片手に、全国の美術館・博物館へ。まずは一振、お近くの展示から会いに行きましょう。"
              : completedCount < 5
              ? "着実に国宝刀剣との縁が結ばれています。次の名刀との出会いを探しましょう。"
              : "数々の名刀をその目で確かめてきました。天下五剣の制覇や全振制覇の旅は続きます。"}
          </p>
        </div>
      </div>
    </div>
  );
}
