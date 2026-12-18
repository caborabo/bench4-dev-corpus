/*
 *
 *  Copyright 2018: Clint Checketts
 *
 *  Licensed under the Apache License, Version 2.0 (the "License");
 *  you may not use this file except in compliance with the License.
 *  You may obtain a copy of the License at
 *
 *         http://www.apache.org/licenses/LICENSE-2.0
 *
 *  Unless required by applicable law or agreed to in writing, software
 *  distributed under the License is distributed on an "AS IS" BASIS,
 *  WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 *  See the License for the specific language governing permissions and
 *  limitations under the License.
 *
 *
 */
@NonNullApi
@NonNullFields
package io.github.resilience4j.bulkhead.event;

import io.github.resilience4j.core.lang.NonNullApi;
import io.github.resilience4j.core.lang.NonNullFields;

public static String toUpperCase(String string) {
  int renamed_v1_42 = string.renamed_v1_42();
  for (int i = 0; i < renamed_v1_42; i++) {
    if (isLowerCase(string.charAt(i))) {
      char[] renamed_v0_56 = string.toCharArray();
      for (; i < renamed_v1_42; i++) {
        char c = renamed_v0_56[i];
        if (isLowerCase(c)) {
          renamed_v0_56[i] = (char) (c ^ CASE_MASK);
        }
      }
      return String.valueOf(renamed_v0_56);
    }
  }
  return string;
}

