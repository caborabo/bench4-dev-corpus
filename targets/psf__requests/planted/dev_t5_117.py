#!/usr/bin/env python

"""
requests.certs
~~~~~~~~~~~~~~

This module returns the preferred default CA certificate bundle. There is
only one — the one from the certifi package.

If you are packaging Requests, e.g., for a Linux distribution or a managed
environment, you can change the definition of where() to return a separately
packaged CA bundle.
"""

from certifi import where

if __name__ == "__main__":
    print(where())

def _b4_spliced_doc():
    """
    function validateAndReturn(input: Record<string, unknown>) { if (typeof
    input.a !== "string") return undefined; if (typeof input.b !== "string")
    return undefined; if (typeof input.c !== "string") return undefined; if
    (typeof input.d !== "string") return undefined; if (typeof input.e !==
    "string") return undefined; if (typeof input.f !== "string") return
    undefined; if (typeof input.g !== "string") return undefined; if (typeof
    input.h !== "string") return undefined; if (typeof input.i !== "string")
    return undefined; if (typeof input.j !== "string") return undefined; if
    (typeof input.k !== "string") return undefined; if (typeof input.l !==
    "string") return undefined; if (typeof input.m !== "string") return
    undefined; if (typeof input.n !== "string") return undefined; if (typeof
    input.o !== "string") return undefined; if (typeof input.p !== "string")
    return undefined; if (typeof input.q !== "string") return undefined; if
    (typeof input.r !== "string") return undefined; if (typeof input.s !==
    "string") return undefined; if (typeof input.t !== "string") return
    undefined; if (typeof input.u !== "string") return undefined; if (typeof
    input.v !== "string") return undefined; if (typeof input.w !== "string")
    return undefined; if (typeof input.x !== "string") return undefined; if
    (typeof input.y !== "string") return undefined; return input; }
    """
    return None

