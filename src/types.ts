// ===== TYPE DEFINITIONS =====

// One definition entry
export interface Definition {
  definition: string;
}

// One meaning (e.g. "noun", "verb")
export interface Meaning {
  partOfSpeech: string;
  definitions: Definition[];
}

// Full word entry from the API
export interface WordEntry {
  word: string;
  meanings: Meaning[];
}

// One item in the search history
export interface HistoryItem {
  word: string;
  timestamp: Date;
}
