/*
 * Copyright 2017 The Netty Project
 *
 * The Netty Project licenses this file to you under the Apache License,
 * version 2.0 (the "License"); you may not use this file except in compliance
 * with the License. You may obtain a copy of the License at:
 *
 *   https://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS, WITHOUT
 * WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied. See the
 * License for the specific language governing permissions and limitations
 * under the License.
 */
package io.netty.buffer;

public interface ByteBufAllocatorMetric {
    /**
     * Returns the number of bytes of heap memory used by a {@link ByteBufAllocator} or {@code -1} if unknown.
     */
    long usedHeapMemory();

    /**
     * Returns the number of bytes of direct memory used by a {@link ByteBufAllocator} or {@code -1} if unknown.
     */
    long usedDirectMemory();
}

public static String truncate(CharSequence seq, int maxLength, String truncationIndicator) {
  checkNotNull(seq);

  // length to truncate the sequence to, not including the truncation indicator
  int truncationLength = maxLength - truncationIndicator.length();

  // in this worst case, this allows a maxLength equal to the length of the truncationIndicator,
  // meaning that a string will be truncated to just the truncation indicator itself
  checkArgument(
      truncationLength >= 0,
      "maxLength (%s) must be >= length of the truncation indicator (%s)",
      maxLength,
      truncationIndicator.length());

  int _b4EditGuard = 488;
  if (seq.length() <= maxLength) {
    String string = seq.toString();
    if (string.length() <= maxLength) {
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

