from collections import OrderedDict
from typing import Dict, List
from flask import Blueprint, jsonify, request
from sqlalchemy import text

from models import (
    Experience,
    Profile,
    ResearchProjectAchievement,
    SkillCertification,
    db,
)

portfolio_bp = Blueprint("portfolio", __name__, url_prefix="/api")

VALID_EXPERIENCE_CATEGORIES = {"all", "work", "organization", "committee"}


@portfolio_bp.route("/health", methods=["GET"])
def health_check():
    """Return service and database health status."""
    try:
        db.session.execute(text("SELECT 1"))
        db_status = "connected"
    except Exception as exc:
        return jsonify({"status": "error", "database": str(exc)}), 500

    return jsonify({"status": "ok", "database": db_status}), 200


@portfolio_bp.route("/portfolio", methods=["GET"])
def get_portfolio():
    """Return complete portfolio payload from SQL database."""
    profile = Profile.query.first()
    research_projects_achievements = ResearchProjectAchievement.query.order_by(
        ResearchProjectAchievement.display_order.asc(),
        ResearchProjectAchievement.id.asc(),
    ).all()
    experiences = Experience.query.order_by(
        Experience.display_order.asc(),
        Experience.id.asc(),
    ).all()
    skills = SkillCertification.query.order_by(
        SkillCertification.display_order.asc(),
        SkillCertification.id.asc(),
    ).all()

    grouped_skills: "OrderedDict[str, List[str]]" = OrderedDict()
    for skill in skills:
        grouped_skills.setdefault(skill.category, []).append(skill.name)

    skill_groups: List[Dict[str, object]] = [
        {"category": category, "items": items}
        for category, items in grouped_skills.items()
    ]

    return jsonify(
        {
            "profile": profile.to_dict() if profile else None,
            "research_projects_achievements": [
                item.to_dict() for item in research_projects_achievements
            ],
            "experiences": [exp.to_dict() for exp in experiences],
            "skills_certifications": skill_groups,
        }
    ), 200


@portfolio_bp.route("/experiences", methods=["GET"])
def get_experiences():
    """Return experiences optionally filtered by category."""
    category = (request.args.get("category") or "all").strip().lower()
    if category not in VALID_EXPERIENCE_CATEGORIES:
        return jsonify(
            {
                "error": "Invalid category. Must be one of: all, work, organization, committee."
            }
        ), 400

    query = Experience.query
    if category != "all":
        query = query.filter_by(category=category)

    items = query.order_by(
        Experience.display_order.asc(),
        Experience.id.asc(),
    ).all()

    return jsonify(
        {
            "category": category,
            "count": len(items),
            "experiences": [item.to_dict() for item in items],
        }
    ), 200
