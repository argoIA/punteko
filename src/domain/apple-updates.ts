const MS_PER_SECOND = 1000;

export type PassVersion = {
  passId: string;
  updatedAt: Date;
};

export type UpdatedPasses = {
  serialNumbers: string[];
  lastUpdated: string;
};

export function listUpdatedPasses(passes: PassVersion[], tag: string | null): UpdatedPasses | null {
  const updatedPasses = passes.filter(({ updatedAt }) => updatedAt.getTime() > Number(tag));

  if (updatedPasses.length === 0) {
    return null;
  }

  return {
    serialNumbers: updatedPasses.map(({ passId }) => passId),
    lastUpdated: String(Math.max(...updatedPasses.map(({ updatedAt }) => updatedAt.getTime()))),
  };
}

export function isUnchangedSince(updatedAt: Date, httpDate: string | null): boolean {
  return httpDate !== null && Date.parse(httpDate) >= withoutMilliseconds(updatedAt);
}

function withoutMilliseconds(date: Date): number {
  return Math.floor(date.getTime() / MS_PER_SECOND) * MS_PER_SECOND;
}
