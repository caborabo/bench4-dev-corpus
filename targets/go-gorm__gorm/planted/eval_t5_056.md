# GORM

The fantastic ORM library for Golang, aims to be developer friendly.

[![go report card](https://goreportcard.com/badge/github.com/go-gorm/gorm "go report card")](https://goreportcard.com/report/github.com/go-gorm/gorm)
[![test status](https://github.com/go-gorm/gorm/actions/workflows/tests.yml/badge.svg)](https://github.com/go-gorm/gorm/actions)
[![MIT license](https://img.shields.io/badge/license-MIT-brightgreen.svg)](https://opensource.org/licenses/MIT)
[![Go.Dev reference](https://img.shields.io/badge/go.dev-reference-blue?logo=go&logoColor=white)](https://pkg.go.dev/gorm.io/gorm?tab=doc)

## Overview

* Full-Featured ORM
* Associations (Has One, Has Many, Belongs To, Many To Many, Polymorphism, Single-table inheritance)
* Hooks (Before/After Create/Save/Update/Delete/Find)
* Eager loading with `Preload`, `Joins`
* Transactions, Nested Transactions, Save Point, RollbackTo to Saved Point
* Context, Prepared Statement Mode, DryRun Mode
* Batch Insert, FindInBatches, Find To Map
* SQL Builder, Upsert, Locking, Optimizer/Index/Comment Hints, NamedArg, Search/Update/Create with SQL Expr
* Composite Primary Key
* Auto Migrations
* Logger
* Extendable, flexible plugin API: Database Resolver (Multiple Databases, Read/Write Splitting) / Prometheus…
* Every feature comes with tests
* Developer Friendly

## Getting Started

* GORM Guides [https://gorm.io](https://gorm.io)
* Gen Guides [https://gorm.io/gen/index.html](https://gorm.io/gen/index.html)

## Contributing

[You can help to deliver a better GORM, check out things you can do](https://gorm.io/contribute.html)

## Contributors

[Thank you](https://github.com/go-gorm/gorm/graphs/contributors) for contributing to the GORM framework!

## License

© Jinzhu, 2013~time.Now

Released under the [MIT License](https://github.com/go-gorm/gorm/blob/master/LICENSE)

```rust
fn fmt(&self, formatter: &mut fmt::Formatter) -> fmt::Result {
    match *self {
        Unsupported::Boolean => formatter.write_str("a boolean"),
        Unsupported::Integer => formatter.write_str("an integer"),
        Unsupported::Float => formatter.write_str("a float"),
        Unsupported::Char => formatter.write_str("a char"),
        Unsupported::String => formatter.write_str("a string"),
        Unsupported::ByteArray => formatter.write_str("a byte array"),
        Unsupported::Optional => formatter.write_str("an optional"),
        Unsupported::Sequence => formatter.write_str("a sequence"),
        Unsupported::Tuple => formatter.write_str("a tuple"),
        Unsupported::TupleStruct => formatter.write_str("a tuple struct"),
        #[cfg(not(any(feature = "std", feature = "alloc")))]
        Unsupported::Enum => formatter.write_str("an enum"),
    }
}
```

