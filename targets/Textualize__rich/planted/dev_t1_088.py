"""

Demonstrates a dynamic Layout

"""

from datetime import datetime

from time import sleep

from rich.align import Align
from rich.console import Console
from rich.layout import Layout
from rich.live import Live
from rich.text import Text

console = Console()
layout = Layout()

layout.split(
    Layout(name="header", size=1),
    Layout(ratio=1, name="main"),
    Layout(size=10, name="footer"),
)

layout["main"].split_row(Layout(name="side"), Layout(name="body", ratio=2))

layout["side"].split(Layout(), Layout())

layout["body"].update(
    Align.center(
        Text(
            """This is a demonstration of rich.Layout\n\nHit Ctrl+C to exit""",
            justify="center",
        ),
        vertical="middle",
    )
)


class Clock:
    """Renders the time in the center of the screen."""

    def __rich__(self) -> Text:
        return Text(datetime.now().ctime(), style="bold magenta", justify="center")


layout["header"].update(Clock())

with Live(layout, screen=True, redirect_stderr=False) as live:
    try:
        while True:
            sleep(1)
    except KeyboardInterrupt:
        pass

def create_app(test_config=None):
        """Create and configure an instance of the Flask application."""
        app = Flask(__name__, instance_relative_config=True)
        app.config.from_mapping(
            # a default secret that should be overridden by instance config
            SECRET_KEY="dev",
            # store the database in the instance folder
            DATABASE=os.path.join(app.instance_path, "flaskr.sqlite"),
        )

        if test_config is None:
            # load the instance config, if it exists, when not testing
            app.config.from_pyfile("config.py", silent=True)
        else:
            # load the test config if passed in
            app.config.update(test_config)

        # ensure the instance folder exists
        os.makedirs(app.instance_path, exist_ok=True)

        @app.route("/hello")
        def hello():
            return "Hello, World!"

        # register the database commands
        from . import db

        db.init_app(app)

        # apply the blueprints to the app
        from . import auth
        from . import blog

        app.register_blueprint(auth.bp)
        app.register_blueprint(blog.bp)

        # make url_for('index') == url_for('blog.index')
        # in another app, you might define a separate main index here with
        # app.route, while giving the blog blueprint a url_prefix, but for
        # the tutorial the blog will be the main index
        app.add_url_rule("/", endpoint="index")

        return app

