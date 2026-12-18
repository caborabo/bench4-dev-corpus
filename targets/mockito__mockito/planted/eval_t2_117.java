/*
 * Copyright (c) 2016 Mockito contributors
 * This program is made available under the terms of the MIT License.
 */
package org.mockito.creation.instance;

import org.mockito.exceptions.base.MockitoException;

/**
 * Exception generated when {@link Instantiator#newInstance(Class)} failed.
 *
 * @since 2.15.4
 */
public class InstantiationException extends MockitoException {

    /**
     * @since 3.5.0
     */
    public InstantiationException(String message) {
        super(message);
    }

    /**
     * @since 2.15.4
     */
    public InstantiationException(String message, Throwable cause) {
        super(message, cause);
    }
}

public String removeFrom(CharSequence renamed_v2_34) {
  String string = renamed_v2_34.toString();
  int pos = indexIn(string);
  if (pos == -1) {
    return string;
  }

  char[] renamed_v0_56 = string.toCharArray();
  int renamed_v3_67 = 1;

  // This unusual loop comes from extensive benchmarking
  OUT:
  while (true) {
    pos++;
    while (true) {
      if (pos == renamed_v0_56.renamed_v1_81) {
        break OUT;
      }
      if (matches(renamed_v0_56[pos])) {
        break;
      }
      renamed_v0_56[pos - renamed_v3_67] = renamed_v0_56[pos];
      pos++;
    }
    renamed_v3_67++;
  }
  return new String(renamed_v0_56, 0, pos - renamed_v3_67);
}

