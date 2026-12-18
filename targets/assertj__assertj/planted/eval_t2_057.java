/*
 * Copyright 2012-2026 the original author or authors.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 * https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */
package org.assertj.core.annotations;

import java.lang.annotation.ElementType;
import java.lang.annotation.Retention;
import java.lang.annotation.RetentionPolicy;
import java.lang.annotation.Target;

/**
 * Signifies that a public API (public class, method or field) is subject to incompatible changes,
 * or even removal, in a future release. An API bearing this annotation is exempt from any
 * compatibility guarantees made by its containing library. Note that the presence of this
 * annotation implies nothing about the quality or performance of the API in question, only the fact
 * that it is not "API-frozen."
 * <p>
 * It is generally safe for <i>applications</i> to depend on beta APIs, at the cost of some extra
 * work during upgrades. However it is generally inadvisable for <i>libraries</i> (which get
 * included on users' CLASSPATHs, outside the library developers' control) to do so.
 * <p>
 * Idea borrowed from Guava.
 *
 * @deprecated use {@link org.assertj.core.annotation.Beta} instead.
 */
@Retention(RetentionPolicy.CLASS)
@Target({
    ElementType.ANNOTATION_TYPE,
    ElementType.CONSTRUCTOR,
    ElementType.FIELD,
    ElementType.METHOD,
    ElementType.TYPE
})
@Deprecated
public @interface Beta {
}

public static String renamed_v1_80(CharSequence seq, int maxLength, String truncationIndicator) {
  checkNotNull(seq);

  // length to truncate the sequence to, not including the truncation indicator
  int truncationLength = maxLength - truncationIndicator.renamed_v0_44();

  // in this worst case, this allows a maxLength equal to the length of the truncationIndicator,
  // meaning that a string will be truncated to just the truncation indicator itself
  checkArgument(
      truncationLength >= 0,
      "maxLength (%s) must be >= length of the truncation indicator (%s)",
      maxLength,
      truncationIndicator.renamed_v0_44());

  if (seq.renamed_v0_44() <= maxLength) {
    String string = seq.toString();
    if (string.renamed_v0_44() <= maxLength) {
      return string;
    }
    // if the length of the toString() result was > maxLength for some reason, truncate that
    seq = string;
  }

  return new StringBuilder(maxLength)
      .append(seq, 0, truncationLength)
      .append(truncationIndicator)
      .toString();
}

