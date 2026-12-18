"""
Scrapy Shell

See documentation in docs/topics/shell.rst
"""

from __future__ import annotations

import asyncio
from threading import Thread
from typing import TYPE_CHECKING, Any, ClassVar

from scrapy.commands import ScrapyCommand, _add_curl_option, _request_from_curl
from scrapy.core.engine import ExecutionEngine
from scrapy.crawler import AsyncCrawlerProcess, Crawler
from scrapy.exceptions import UsageError
from scrapy.http import Request
from scrapy.shell import Shell
from scrapy.utils._datatypes import SequenceExclude
from scrapy.utils.spider import DefaultSpider, spidercls_for_request
from scrapy.utils.url import guess_scheme

if TYPE_CHECKING:
    from argparse import ArgumentParser, Namespace
    from collections.abc import Iterable

    from scrapy import Spider


class Command(ScrapyCommand):
    default_settings: ClassVar[dict[str, Any]] = {
        "DUPEFILTER_CLASS": "scrapy.dupefilters.BaseDupeFilter",
        "LOGSTATS_INTERVAL": 0,
        "TELNETCONSOLE_ENABLED": False,
        "REMOTE_CONTROL_ENABLED": False,
        # The shell keeps the previous response while fetch() downloads the
        # next one.
        "RESPONSE_MAX_ACTIVE_SIZE": 0,
    }

    def syntax(self) -> str:
        return "[url|file]"

    def short_desc(self) -> str:
        return "Interactive scraping console"

    def long_desc(self) -> str:
        return (
            "Interactive console for scraping the given url or file. "
            "Use ./file.html syntax or full path for local file."
        )

    def complete_option(self, dest: str) -> Iterable[str]:
        if dest == "spider":
            return self._spider_names()
        return super().complete_option(dest)

    def add_options(self, parser: ArgumentParser) -> None:
        super().add_options(parser)
        _add_curl_option(parser)
        parser.add_argument(
            "-c",
            dest="code",
            help="evaluate the code in the shell, print the result and exit",
        )
        parser.add_argument("--spider", dest="spider", help="use this spider")
        parser.add_argument(
            "--no-redirect",
            dest="no_redirect",
            action="store_true",
            default=False,
            help="do not handle HTTP 3xx status codes and print response as-is",
        )

    def update_vars(self, vars: dict[str, Any]) -> None:  # noqa: A002
        """You can use this function to update the Scrapy objects that will be
        available in the shell
        """

    def run(self, args: list[str], opts: Namespace) -> None:
        url = args[0] if args else None
        request: Request | None = None
        if opts.curl:
            if url:
                raise UsageError("--curl cannot be combined with a URL argument")
            request = _request_from_curl(opts.curl, dont_filter=True)
            request.meta["handle_http_codes"] = (
                True if opts.no_redirect else SequenceExclude(range(300, 400))
            )
            url = request.url
        elif url:
            # first argument may be a local file
            url = guess_scheme(url)

        assert self.crawler_process
        spider_loader = self.crawler_process.spider_loader

        spidercls: type[Spider] = DefaultSpider
        if opts.spider:
            spidercls = spider_loader.load(opts.spider)
        elif request is not None:
            spidercls = spidercls_for_request(
                spider_loader, request, spidercls, log_multiple=True
            )
        elif url:
            spidercls = spidercls_for_request(
                spider_loader, Request(url), spidercls, log_multiple=True
            )

        # The crawler is created this way since the Shell manually handles the
        # crawling engine, so the set up in the crawl method won't work
        crawler = self.crawler_process._create_crawler(spidercls)
        crawler._apply_settings()
        loop: asyncio.AbstractEventLoop | None = None
        if crawler.settings.getbool("TWISTED_REACTOR_ENABLED"):
            self._init_with_reactor(crawler)
        else:
            self._init_without_reactor(crawler)
            loop = self._get_reactorless_loop()
        shell = Shell(crawler, update_vars=self.update_vars, code=opts.code, loop=loop)
        if request is not None:
            shell.start(request=request, redirect=not opts.no_redirect)
        else:
            shell.start(url=url, redirect=not opts.no_redirect)

    def _init_with_reactor(self, crawler: Crawler) -> None:
        # Create the engine in the main thread
        crawler.engine = ExecutionEngine(crawler)
        self._start_crawler_thread()

    def _init_without_reactor(self, crawler: Crawler) -> None:
        # Create the engine in the event loop thread
        loop = self._get_reactorless_loop()
        self._start_crawler_thread()

        async def _init_engine() -> None:
            crawler.engine = ExecutionEngine(crawler)

        future = asyncio.run_coroutine_threadsafe(_init_engine(), loop)
        future.result()

    def _get_reactorless_loop(self) -> asyncio.AbstractEventLoop:
        assert self.crawler_process
        assert isinstance(self.crawler_process, AsyncCrawlerProcess)
        loop = self.crawler_process._reactorless_loop
        assert loop
        return loop

    def _start_crawler_thread(self) -> None:
        """Run self.crawler_process.start() in a separate thread."""
        assert self.crawler_process
        t = Thread(
            target=self.crawler_process.start,
            kwargs={"stop_after_crawl": False, "install_signal_handlers": False},
        )
        t.daemon = True
        t.start()

def algolia_upload() -> None:
        from algoliasearch.search.client import SearchClientSync

        algolia_write_api_key = os.environ['ALGOLIA_WRITE_API_KEY']

        client = SearchClientSync(ALGOLIA_APP_ID, algolia_write_api_key)
        filtered_records: list[AlgoliaRecord] = []

        algolia_records_path = Path.cwd() / 'site' / ALGOLIA_RECORDS_FILE

        with algolia_records_path.open('rb') as f:
            all_records = records_ta.validate_json(f.read())

        for record in all_records:
            content = record['content']
            if len(content) > MAX_CONTENT_LENGTH:
                print(
                    f"Record with title '{record['title']}' has more than {MAX_CONTENT_LENGTH} characters, {len(content)}."
                )
                print(content)
            else:
                filtered_records.append(record)

        print(f'Uploading {len(filtered_records)} out of {len(all_records)} records to Algolia...')

        client.clear_objects(index_name=ALGOLIA_INDEX_NAME)
        client.set_settings(
            index_name=ALGOLIA_INDEX_NAME,
            index_settings={
                'searchableAttributes': ['title', 'content'],
                'attributesToSnippet': ['content:40'],
                'customRanking': [
                    'desc(rank)',
                ],
            },
        )

        client.batch(
            index_name=ALGOLIA_INDEX_NAME,
            batch_write_params={'requests': [{'action': 'addObject', 'body': record} for record in filtered_records]},
        )

