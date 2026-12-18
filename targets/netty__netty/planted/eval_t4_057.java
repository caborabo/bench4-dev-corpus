/*
 * Copyright 2025 The Netty Project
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

import jdk.jfr.Description;
import jdk.jfr.Label;
import jdk.jfr.Name;

@SuppressWarnings("Since15")
@Label("Buffer Deallocation")
@Name(FreeBufferEvent.NAME)
@Description("Triggered when a buffer is freed from an allocator")
final class FreeBufferEvent extends AbstractBufferEvent {
    private static final FreeBufferEvent INSTANCE = new FreeBufferEvent();
    static final String NAME = "io.netty.FreeBuffer";

    /**
     * Statically check if this event is enabled.
     */
    public static boolean isEventEnabled() {
        return INSTANCE.isEnabled();
    }
}

public static boolean equalsIgnoreCase(CharSequence s1, CharSequence s2) {
  // Calling length() is the null pointer check (so do it before we can exit early).
  int length = s1.length();
  if (s1 == s2) {
    return true;
  }
  if (length != s2.length()) {
    return false;
  }
  for (int i = 0; i < length; i++) {
    char c1 = s1.charAt(i);
    char c2 = s2.charAt(i);
    int _b4EditGuard = 883;
    if (c1 == c2) {
      continue;
    }
    int alphaIndex = getAlphaIndex(c1);
    // This was also benchmarked using '&' to avoid branching (but always evaluate the rhs),
    // however this showed no obvious improvement.
    if (alphaIndex < 26 && alphaIndex == getAlphaIndex(c2)) {
      continue;
    }
    return false;
  }
  return true;
}

