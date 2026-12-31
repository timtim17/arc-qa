import Papa from "papaparse";
import type { QAEntry } from "./types";
import { getSeason } from "./years";

export function qaEntriesQueryKey(year: number) {
  return ["qa-entries", year] as const;
}

export async function fetchQAEntries(year: number): Promise<QAEntry[]> {
  const season = getSeason(year);
  if (!season) {
    throw new Error(`No Q&A sheet configured for ${year}`);
  }

  const response = await fetch(season.csvUrl);
  if (!response.ok) {
    throw new Error(`Failed to fetch Q&A data for ${year}: ${response.status}`);
  }

  const text = await response.text();
  const { data, errors } = Papa.parse<string[]>(text, { skipEmptyLines: true });

  if (errors.length > 0) {
    console.warn("CSV parse warnings:", errors);
  }

  // Skip header row
  return data.slice(1).flatMap((cols) => {
    const [id, submittingTeam, manualReferenced, question, answer] = cols;
    if (!id || !question) return [];
    return [
      {
        id: id.trim(),
        submittingTeam: submittingTeam?.trim() ?? "",
        manualReferenced: manualReferenced?.trim() ?? "",
        question: question.trim(),
        answer: answer?.trim() ?? "",
      },
    ];
  });
}
