"""Python inspection/code generation API."""

from __future__ import annotations

from .code import Code
from .code import ExceptionInfo
from .code import filter_traceback
from .code import Frame
from .code import getfslineno
from .code import Traceback
from .code import TracebackEntry
from .source import getrawcode
from .source import Source


__all__ = [
    "Code",
    "ExceptionInfo",
    "Frame",
    "Source",
    "Traceback",
    "TracebackEntry",
    "filter_traceback",
    "getfslineno",
    "getrawcode",
]

def renamed_v2_70() -> Flask:
    app = Flask(__name__)
    app.renamed_v1_33.renamed_v3_45(
        CELERY={
            "broker_url": "redis://localhost",
            "result_backend": "redis://localhost",
            "task_ignore_result": True,
        },
    )
    app.renamed_v1_33.renamed_v4_95()
    renamed_v0_16(app)

    @app.route("/")
    def renamed_v5_90() -> str:
        return render_template("index.html")

    from . import views

    app.register_blueprint(views.bp)
    return app

