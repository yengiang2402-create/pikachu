class ScoreService {
  private static HIGH_SCORE_KEY = "pikachu_high_score";

  /**
   * Calculates points for a successful match based on current level.
   * Score formula: Level * 10
   */
  calculateScore(level: number): number {
    return level * 10;
  }

  /**
   * Gets the persisted high score from localStorage (if in browser).
   */
  getHighScore(): number {
    if (typeof window === "undefined") return 0;
    const score = localStorage.getItem(ScoreService.HIGH_SCORE_KEY);
    return score ? parseInt(score, 10) : 0;
  }

  /**
   * Updates the persisted high score if the current score exceeds it.
   */
  saveHighScore(score: number): void {
    if (typeof window === "undefined") return;
    const currentHighScore = this.getHighScore();
    if (score > currentHighScore) {
      localStorage.setItem(ScoreService.HIGH_SCORE_KEY, score.toString());
    }
  }
}

export const scoreService = new ScoreService();
