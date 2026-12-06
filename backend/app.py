import os
from dotenv import load_dotenv
from flask import Flask
from flask_cors import CORS

from models import Profile, db
from routes.contact_routes import contact_bp
from routes.portfolio_routes import portfolio_bp
from seed import seed_cv_data

load_dotenv()

BASE_DIR = os.path.abspath(os.path.dirname(__file__))


def create_app() -> Flask:
    """Create and configure the Flask application instance."""
    app = Flask(__name__)

    default_sqlite_path = os.path.join(BASE_DIR, "portfolio.db")
    database_url = os.environ.get("DATABASE_URL") or f"sqlite:///{default_sqlite_path}"

    app.config["SQLALCHEMY_DATABASE_URI"] = database_url
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    app.config["JSON_SORT_KEYS"] = False

    CORS(app)

    db.init_app(app)

    app.register_blueprint(portfolio_bp)
    app.register_blueprint(contact_bp)

    with app.app_context():
        db.create_all()
        if Profile.query.first() is None:
            seed_cv_data(clear_existing=True)

    return app


app = create_app()

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    app.run(host="0.0.0.0", port=port, debug=True)
