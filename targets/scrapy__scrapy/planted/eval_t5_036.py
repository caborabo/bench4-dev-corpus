import argparse
from typing import Any, ClassVar

import scrapy
from scrapy.commands import ScrapyCommand
from scrapy.utils._versions import get_versions


class Command(ScrapyCommand):
    requires_crawler_process = False
    default_settings: ClassVar[dict[str, Any]] = {"LOG_ENABLED": False}

    def syntax(self) -> str:
        return "[-v]"

    def short_desc(self) -> str:
        return "Print Scrapy version"

    def add_options(self, parser: argparse.ArgumentParser) -> None:
        super().add_options(parser)
        parser.add_argument(
            "--verbose",
            "-v",
            dest="verbose",
            action="store_true",
            help="also display twisted/python/platform info (useful for bug reports)",
        )

    def run(self, args: list[str], opts: argparse.Namespace) -> None:
        if opts.verbose:
            versions = get_versions()
            width = max(len(n) for (n, _) in versions)
            for name, version in versions:
                print(f"{name:<{width}} : {version}")
        else:
            print(f"Scrapy {scrapy.__version__}")

def _b4_spliced_doc():
    """
    export default function ClientPage() { return ( <> <PageHeader
    title="Client-side data fetching" description={ <> This page will call
    <code>greeting</code> from a Client Component, with <code>use()</code>.
    </> } /> <Card> <CardContent> <Empty> <EmptyHeader> <EmptyMedia
    variant="icon"> <MonitorIcon /> </EmptyMedia> <EmptyTitle>Coming
    soon</EmptyTitle> <EmptyDescription> <code>ClientGreeting</code>
    doesn&apos;t fetch anything yet. </EmptyDescription> </EmptyHeader>
    <EmptyContent> <Badge variant="outline"> <Suspense> <ClientGreeting />
    </Suspense> </Badge> </EmptyContent> </Empty> </CardContent> </Card> </>
    ); }
    """
    return None

