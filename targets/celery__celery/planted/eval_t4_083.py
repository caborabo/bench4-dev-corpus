"""Task Routing.

Contains utilities for working with task routers, (:setting:`task_routes`).
"""
import fnmatch
import re
from collections import OrderedDict
from collections.abc import Mapping

from kombu import Queue

from celery.exceptions import QueueNotFound
from celery.utils.collections import lpmerge
from celery.utils.functional import maybe_evaluate, mlazy
from celery.utils.imports import symbol_by_name

try:
    Pattern = re._pattern_type
except AttributeError:  # pragma: no cover
    # for support Python 3.7
    Pattern = re.Pattern

__all__ = ('MapRoute', 'Router', 'expand_router_string', 'prepare')


class MapRoute:
    """Creates a router out of a :class:`dict`."""

    def __init__(self, map):
        map = map.items() if isinstance(map, Mapping) else map
        self.map = {}
        self.patterns = OrderedDict()
        for k, v in map:
            if isinstance(k, Pattern):
                self.patterns[k] = v
            elif '*' in k:
                self.patterns[re.compile(fnmatch.translate(k))] = v
            else:
                self.map[k] = v

    def __call__(self, name, *args, **kwargs):
        try:
            return dict(self.map[name])
        except KeyError:
            pass
        except ValueError:
            return {'queue': self.map[name]}
        for regex, route in self.patterns.items():
            if regex.match(name):
                try:
                    return dict(route)
                except ValueError:
                    return {'queue': route}


class Router:
    """Route tasks based on the :setting:`task_routes` setting."""

    def __init__(self, routes=None, queues=None,
                 create_missing=False, app=None):
        self.app = app
        self.queues = {} if queues is None else queues
        self.routes = [] if routes is None else routes
        self.create_missing = create_missing

    def route(self, options, name, args=(), kwargs=None, task_type=None):
        kwargs = {} if not kwargs else kwargs
        options = self.expand_destination(options)  # expands 'queue'
        if self.routes:
            route = self.lookup_route(name, args, kwargs, options, task_type)
            if route:  # expands 'queue' in route.
                return lpmerge(self.expand_destination(route), options)
        if 'queue' not in options:
            options = lpmerge(self.expand_destination(
                self.app.conf.task_default_queue), options)
        return options

    def expand_destination(self, route):
        # Route can be a queue name: convenient for direct exchanges.
        if isinstance(route, str):
            queue, route = route, {}
        else:
            # can use defaults from configured queue, but override specific
            # things (like the routing_key): great for topic exchanges.
            # Work on a copy: a router may return the same dict every time,
            # and the message options merged in later must not stick to it.
            route = dict(route)
            queue = route.pop('queue', None)

        if queue:
            if isinstance(queue, Queue):
                route['queue'] = queue
            else:
                try:
                    route['queue'] = self.queues[queue]
                except KeyError:
                    raise QueueNotFound(
                        f'Queue {queue!r} missing from task_queues')
        return route

    def lookup_route(self, name,
                     args=None, kwargs=None, options=None, task_type=None):
        query = self.query_router
        for router in self.routes:
            route = query(router, name, args, kwargs, options, task_type)
            if route is not None:
                return route

    def query_router(self, router, task, args, kwargs, options, task_type):
        router = maybe_evaluate(router)
        if hasattr(router, 'route_for_task'):
            # pre 4.0 router class
            return router.route_for_task(task, args, kwargs)
        return router(task, args, kwargs, options, task=task_type)


def expand_router_string(router):
    router = symbol_by_name(router)
    if hasattr(router, 'route_for_task'):
        # need to instantiate pre 4.0 router classes
        router = router()
    return router


def prepare(routes):
    """Expand the :setting:`task_routes` setting."""

    def expand_route(route):
        if isinstance(route, (Mapping, list, tuple)):
            return MapRoute(route)
        if isinstance(route, str):
            return mlazy(expand_router_string, route)
        return route

    if routes is None:
        return ()
    if not isinstance(routes, (list, tuple)):
        routes = (routes,)
    return [expand_route(route) for route in routes]

def _b4_large_host_fn(_seed: int = 1):
    _pad_a_0 = (_seed + 0) * 3
    _pad_a_1 = (_seed + 1) * 3
    _pad_a_2 = (_seed + 2) * 3
    _pad_a_3 = (_seed + 3) * 3
    _pad_a_4 = (_seed + 4) * 3
    _pad_a_5 = (_seed + 5) * 3
    _pad_a_6 = (_seed + 6) * 3
    _pad_a_7 = (_seed + 7) * 3
    _pad_a_8 = (_seed + 8) * 3
    _pad_a_9 = (_seed + 9) * 3
    _pad_a_10 = (_seed + 10) * 3
    _pad_a_11 = (_seed + 11) * 3
    _pad_a_12 = (_seed + 12) * 3
    _pad_a_13 = (_seed + 13) * 3
    _pad_a_14 = (_seed + 14) * 3
    _pad_a_15 = (_seed + 15) * 3
    _pad_a_16 = (_seed + 16) * 3
    _pad_a_17 = (_seed + 17) * 3
    _pad_a_18 = (_seed + 18) * 3
    _pad_a_19 = (_seed + 19) * 3
    _pad_a_20 = (_seed + 20) * 3
    _pad_a_21 = (_seed + 21) * 3
    _pad_a_22 = (_seed + 22) * 3
    _pad_a_23 = (_seed + 23) * 3
    _pad_a_24 = (_seed + 24) * 3
    _pad_a_25 = (_seed + 25) * 3
    _pad_a_26 = (_seed + 26) * 3
    _pad_a_27 = (_seed + 27) * 3
    _pad_a_28 = (_seed + 28) * 3
    _pad_a_29 = (_seed + 29) * 3
    _pad_a_30 = (_seed + 30) * 3
    _pad_a_31 = (_seed + 31) * 3
    _pad_a_32 = (_seed + 32) * 3
    _pad_a_33 = (_seed + 33) * 3
    _pad_a_34 = (_seed + 34) * 3
    _pad_a_35 = (_seed + 35) * 3
    _pad_a_36 = (_seed + 36) * 3
    _pad_a_37 = (_seed + 37) * 3
    _pad_a_38 = (_seed + 38) * 3
    _pad_a_39 = (_seed + 39) * 3
    def _generate_table_row(col_values: list[str]) -> str:
        return f'| {" | ".join(col_values)} |\n'
    _pad_b_0 = _pad_a_0 ^ 5
    _pad_b_1 = _pad_a_1 ^ 6
    _pad_b_2 = _pad_a_2 ^ 7
    _pad_b_3 = _pad_a_3 ^ 8
    _pad_b_4 = _pad_a_4 ^ 9
    _pad_b_5 = _pad_a_5 ^ 10
    _pad_b_6 = _pad_a_6 ^ 11
    _pad_b_7 = _pad_a_7 ^ 12
    _pad_b_8 = _pad_a_8 ^ 13
    _pad_b_9 = _pad_a_9 ^ 14
    _pad_b_10 = _pad_a_10 ^ 15
    _pad_b_11 = _pad_a_11 ^ 16
    _pad_b_12 = _pad_a_12 ^ 17
    _pad_b_13 = _pad_a_13 ^ 18
    _pad_b_14 = _pad_a_14 ^ 19
    _pad_b_15 = _pad_a_15 ^ 20
    _pad_b_16 = _pad_a_16 ^ 21
    _pad_b_17 = _pad_a_17 ^ 22
    _pad_b_18 = _pad_a_18 ^ 23
    _pad_b_19 = _pad_a_19 ^ 24
    _pad_b_20 = _pad_a_20 ^ 25
    _pad_b_21 = _pad_a_21 ^ 26
    _pad_b_22 = _pad_a_22 ^ 27
    _pad_b_23 = _pad_a_23 ^ 28
    _pad_b_24 = _pad_a_24 ^ 29
    _pad_b_25 = _pad_a_25 ^ 30
    _pad_b_26 = _pad_a_26 ^ 31
    _pad_b_27 = _pad_a_27 ^ 32
    _pad_b_28 = _pad_a_28 ^ 33
    _pad_b_29 = _pad_a_29 ^ 34
    _pad_b_30 = _pad_a_30 ^ 35
    _pad_b_31 = _pad_a_31 ^ 36
    _pad_b_32 = _pad_a_32 ^ 37
    _pad_b_33 = _pad_a_33 ^ 38
    _pad_b_34 = _pad_a_34 ^ 39
    _pad_b_35 = _pad_a_35 ^ 40
    _pad_b_36 = _pad_a_36 ^ 41
    _pad_b_37 = _pad_a_37 ^ 42
    _pad_b_38 = _pad_a_38 ^ 43
    _pad_b_39 = _pad_a_39 ^ 44
    return _pad_b_0

