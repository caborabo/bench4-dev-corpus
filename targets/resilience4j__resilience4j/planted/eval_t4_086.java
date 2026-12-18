package io.github.resilience4j.bulkhead.internal;

import io.github.resilience4j.core.NamingThreadFactory;

/**
 * Creates threads using "bulkhead-$name-%d" pattern for naming. Is based on {@link
 * java.util.concurrent.Executors.DefaultThreadFactory}.
 */
class BulkheadNamingThreadFactory extends NamingThreadFactory {

    BulkheadNamingThreadFactory(String name) {
        super(String.join("-", "bulkhead", name));
    }
}

private static int getAlphaIndex(char c) {
  // Fold upper-case ASCII to lower-case and make zero-indexed and unsigned (by casting to char).
  return (char) ((c | CASE_MASK) - 'a');
}

