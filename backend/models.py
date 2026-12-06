from datetime import datetime
import json
from typing import Any, Dict, List
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


class Profile(db.Model):
    """Owner profile and educational background."""

    __tablename__ = "profiles"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    headline = db.Column(db.String(255), nullable=False, default="PORTOFOLIO TEKNIK")
    summary = db.Column(db.Text, nullable=False)
    university = db.Column(db.String(150), nullable=False)
    major = db.Column(db.String(150), nullable=False)
    education_period = db.Column(db.String(50), nullable=False)
    gpa = db.Column(db.String(20), nullable=False)
    high_school = db.Column(db.String(150), nullable=False)
    high_school_major = db.Column(db.String(150), nullable=False)
    high_school_period = db.Column(db.String(50), nullable=False)
    email = db.Column(db.String(150), nullable=False)
    phone = db.Column(db.String(50), nullable=False)
    linkedin = db.Column(db.String(255), nullable=False)
    highlights_json = db.Column(db.Text, nullable=False, default="[]")

    def to_dict(self) -> Dict[str, Any]:
        """Serialize profile record for JSON API responses."""
        try:
            highlights: List[Dict[str, str]] = json.loads(self.highlights_json or "[]")
        except (TypeError, ValueError):
            highlights = []

        return {
            "id": self.id,
            "name": self.name,
            "headline": self.headline,
            "summary": self.summary,
            "education": {
                "university": self.university,
                "major": self.major,
                "period": self.education_period,
                "gpa": self.gpa,
                "high_school": self.high_school,
                "high_school_major": self.high_school_major,
                "high_school_period": self.high_school_period,
            },
            "email": self.email,
            "phone": self.phone,
            "linkedin": self.linkedin,
            "highlights": highlights,
        }


class ResearchProjectAchievement(db.Model):
    """Combined research, technical projects, and competition achievements."""

    __tablename__ = "research_projects_achievements"

    id = db.Column(db.Integer, primary_key=True)
    entry_type = db.Column(db.String(50), nullable=False)  # project | research | achievement
    status = db.Column(db.String(100), nullable=True)
    title = db.Column(db.String(300), nullable=False)
    organizer = db.Column(db.String(255), nullable=True)
    period = db.Column(db.String(50), nullable=True)
    description = db.Column(db.Text, nullable=True)
    tags_json = db.Column(db.Text, nullable=False, default="[]")
    display_order = db.Column(db.Integer, nullable=False, default=0)

    def to_dict(self) -> Dict[str, Any]:
        """Serialize entry for JSON API responses."""
        try:
            tags: List[str] = json.loads(self.tags_json or "[]")
        except (TypeError, ValueError):
            tags = []

        return {
            "id": self.id,
            "entry_type": self.entry_type,
            "status": self.status,
            "title": self.title,
            "organizer": self.organizer,
            "period": self.period,
            "description": self.description,
            "tags": tags,
            "display_order": self.display_order,
        }


class Experience(db.Model):
    """Work, organization, and committee/volunteer experience."""

    __tablename__ = "experiences"

    id = db.Column(db.Integer, primary_key=True)
    category = db.Column(db.String(30), nullable=False, index=True)  # work | organization | committee
    role = db.Column(db.String(200), nullable=False)
    organization = db.Column(db.String(255), nullable=False)
    period = db.Column(db.String(100), nullable=False)
    description = db.Column(db.Text, nullable=True)
    display_order = db.Column(db.Integer, nullable=False, default=0)

    def to_dict(self) -> Dict[str, Any]:
        """Serialize experience record for JSON API responses."""
        return {
            "id": self.id,
            "category": self.category,
            "role": self.role,
            "organization": self.organization,
            "period": self.period,
            "description": self.description,
            "display_order": self.display_order,
        }


class SkillCertification(db.Model):
    """Technical tools, interpersonal competencies, training, and certifications."""

    __tablename__ = "skills_certifications"

    id = db.Column(db.Integer, primary_key=True)
    category = db.Column(db.String(120), nullable=False)
    name = db.Column(db.String(150), nullable=False)
    display_order = db.Column(db.Integer, nullable=False, default=0)

    def to_dict(self) -> Dict[str, Any]:
        """Serialize skill/certification item for JSON API responses."""
        return {
            "id": self.id,
            "category": self.category,
            "name": self.name,
            "display_order": self.display_order,
        }


class ContactMessage(db.Model):
    """Visitor messages submitted through the portfolio contact form."""

    __tablename__ = "contact_messages"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    email = db.Column(db.String(150), nullable=False)
    subject = db.Column(db.String(200), nullable=True)
    message = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)

    def to_dict(self) -> Dict[str, Any]:
        """Serialize saved contact message."""
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "subject": self.subject,
            "message": self.message,
            "created_at": self.created_at.isoformat() + "Z",
        }
