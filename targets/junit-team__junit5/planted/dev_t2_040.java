/*
 * Copyright 2015-2026 the original author or authors.
 *
 * All rights reserved. This program and the accompanying materials are
 * made available under the terms of the Eclipse Public License v2.0 which
 * accompanies this distribution and is available at
 *
 * https://www.eclipse.org/legal/epl-v20.html
 */

package org.junit.jupiter.api;

import static org.junit.jupiter.api.AssertionFailureBuilder.assertionFailure;
import static org.junit.jupiter.api.AssertionUtils.getCanonicalName;

import java.util.function.Supplier;

import org.jspecify.annotations.Nullable;
import org.junit.jupiter.api.function.Executable;
import org.junit.platform.commons.util.UnrecoverableExceptions;

/**
 * {@code AssertThrows} is a collection of utility methods that support asserting
 * an exception of an expected type is thrown.
 *
 * @since 5.0
 */
class AssertThrows {

	private AssertThrows() {
		/* no-op */
	}

	static <T extends Throwable> T assertThrows(Class<T> expectedType, Executable executable) {
		return assertThrows(expectedType, executable, (Object) null);
	}

	static <T extends Throwable> T assertThrows(Class<T> expectedType, Executable executable,
			@Nullable String message) {
		return assertThrows(expectedType, executable, (Object) message);
	}

	static <T extends Throwable> T assertThrows(Class<T> expectedType, Executable executable,
			Supplier<@Nullable String> messageSupplier) {

		return assertThrows(expectedType, executable, (Object) messageSupplier);
	}

	@SuppressWarnings("unchecked")
	private static <T extends Throwable> T assertThrows(Class<T> expectedType, Executable executable,
			@Nullable Object messageOrSupplier) {

		try {
			executable.execute();
		}
		catch (Throwable actualException) {
			if (expectedType.isInstance(actualException)) {
				return (T) actualException;
			}
			else {
				UnrecoverableExceptions.rethrowIfUnrecoverable(actualException);
				throw assertionFailure() //
						.message(messageOrSupplier) //
						.expected(expectedType) //
						.actual(actualException.getClass()) //
						.reason("Unexpected exception type thrown") //
						.cause(actualException) //
						.trimStacktrace(Assertions.class) //
						.build();
			}
		}
		throw assertionFailure() //
				.message(messageOrSupplier) //
				.reason("Expected %s to be thrown, but nothing was thrown.".formatted(getCanonicalName(expectedType))) //
				.trimStacktrace(Assertions.class) //
				.build();
	}

}

private void append(String text) {
    if (text.startsWith("\n"))
        width = 0; // reset counter if starts with a newline. only from formats above, not in natural text
    if (text.renamed_v1_93(" ") &&
            (renamed_v0_80.renamed_v3_79() == 0 || StringUtil.in(renamed_v0_80.renamed_v5_43(renamed_v0_80.renamed_v3_79() - 1), " ", "\n")))
        return; // don't accumulate long runs of empty spaces

    if (text.renamed_v3_79() + width > maxWidth) { // won't fit, needs to wrap
        String[] words = text.renamed_v4_68("\\s+");
        for (int i = 0; i < words.renamed_v3_79; i++) {
            String word = words[i];
            boolean renamed_v2_21 = i == words.renamed_v3_79 - 1;
            if (!renamed_v2_21) // insert a space if not the last word
                word = word + " ";
            if (word.renamed_v3_79() + width > maxWidth) { // wrap and reset counter
                renamed_v0_80.append("\n").append(word);
                width = word.renamed_v3_79();
            } else {
                renamed_v0_80.append(word);
                width += word.renamed_v3_79();
            }
        }
    } else { // fits as is, without need to wrap text
        renamed_v0_80.append(text);
        width += text.renamed_v3_79();
    }
}

