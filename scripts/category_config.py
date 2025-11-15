"""
Category configuration loader.
Loads category definitions from data/categories.json.
"""

import json
from pathlib import Path
from typing import Dict, List

# Get project root directory
PROJECT_ROOT = Path(__file__).parent.parent

def load_category_config() -> Dict:
    """Load category configuration from JSON file."""
    config_path = PROJECT_ROOT / "data" / "categories.json"

    if not config_path.exists():
        raise FileNotFoundError(
            f"Category configuration not found at {config_path}. "
            "Please ensure data/categories.json exists."
        )

    with open(config_path, "r", encoding="utf-8") as f:
        return json.load(f)

def get_category_patterns() -> Dict[str, List[str]]:
    """
    Get category patterns for merchant name matching.
    Returns a dict mapping category keys to lists of merchant name patterns.
    """
    config = load_category_config()
    categories = config.get("categories", {})

    # Extract just the patterns in the format the parser expects
    patterns = {}
    for key, data in categories.items():
        # Skip uncategorized as it has no patterns
        if key != "uncategorized" and data.get("patterns"):
            patterns[key] = data["patterns"]

    return patterns

def get_category_order() -> List[str]:
    """Get the canonical ordering of categories."""
    config = load_category_config()
    return config.get("categoryOrder", [])

def get_category_label(key: str) -> str:
    """Get the display label for a category key."""
    config = load_category_config()
    categories = config.get("categories", {})

    if key in categories:
        return categories[key].get("label", key)

    return key.replace("_", " ").title()

# Pre-load patterns for backwards compatibility
CATEGORY_PATTERNS = get_category_patterns()
