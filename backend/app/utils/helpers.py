def normalize_scores(scores: dict[str, float]) -> dict[str, float]:
    s = sum(scores.values())
    if s == 0:
        return {k: 0 for k in scores}
    return {k: v/s for k, v in scores.items()}
