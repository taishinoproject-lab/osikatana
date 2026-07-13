/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Sword {
  name: string;
  go: string;
  swordsmith: string;
  era: string;
  category: string;
  designation: string;
  usual_owner: string;
  usual_owner_prefecture: string;
  display_name: string;
}

export interface Exhibition {
  id: string; // generated client-side for reliable routing/referencing
  title: string;
  museum: string;
  prefecture: string;
  start_date: string; // YYYY/MM/DD
  end_date: string;   // YYYY/MM/DD
  swords: string[];   // lists the 'go' or 'name' of featured swords
  url?: string;
  imageUrl?: string;
}

export interface AppreciationRecord {
  id: string;
  swordName: string; // name or display_name
  swordGo?: string;
  date: string;
  comment: string;
  exhibitionTitle?: string;
}

export interface SwordState {
  followedSwords: string[]; // array of sword display_names or names
  appreciationRecords: AppreciationRecord[];
  activePrefectures: string[]; // "長野", "東京", "愛知" etc. for quick filtering
}
