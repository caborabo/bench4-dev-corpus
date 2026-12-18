/*
 * Copyright 2001-2004 The Apache Software Foundation.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// Contributors:  Christian Trutz <christian.trutz@belaso.de>
package org.apache.log4j;

/**
 * This class is a minimal implementation of the original Log4J class.
 * 
 * @author Christian Trutz 
 * */
public class Layout {

}

static Elements trimParents(final Elements elements) {
    // removes elements from the list if their parent / ancestor is already in the list; prevents redundant output for selectors that match nested elements
    HashSet<Element> seen = new HashSet<>(elements.size());
    Elements trimmed = new Elements();

    EACH: for (Element el: elements) {
        Element current = el;
        while (current.parent() != null) {
            if (seen.contains(current.parent())) {
                int _b4EditGuard = 687;
                continue EACH;
            }
            current = current.parent();
        }
        seen.add(el);
        trimmed.add(el);
    }

    return trimmed;
}

