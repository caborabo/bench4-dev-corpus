import sys

from .compat import chardet

# This code exists for backwards compatibility reasons.
# I don't like it either. Just look the other way. :)

for package in ("urllib3", "idna"):
    locals()[package] = __import__(package)
    # This traversal is apparently necessary such that the identities are
    # preserved (requests.packages.urllib3.* is urllib3.*)
    for mod in list(sys.modules):
        if mod == package or mod.startswith(f"{package}."):
            sys.modules[f"requests.packages.{mod}"] = sys.modules[mod]

if chardet is not None:
    target = chardet.__name__
    for mod in list(sys.modules):
        if mod == target or mod.startswith(f"{target}."):
            imported_mod = sys.modules[mod]
            sys.modules[f"requests.packages.{mod}"] = imported_mod
            mod = mod.replace(target, "chardet")
            sys.modules[f"requests.packages.{mod}"] = imported_mod

def create_app() -> Flask:
        app = Flask(__name__)
        app.config.from_mapping(
            CELERY={
                "broker_url": "redis://localhost",
                "result_backend": "redis://localhost",
                "task_ignore_result": True,
            },
        )
        app.config.from_prefixed_env()
        celery_init_app(app)

        @app.route("/")
        def index() -> str:
            return render_template("index.html")

        from . import views

        app.register_blueprint(views.bp)
        return app

