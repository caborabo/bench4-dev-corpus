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

package org.apache.log4j.spi;

public class Filter {
}

static void applyCookiesToRequest(HttpConnection.Request req, BiConsumer<String, String> setter) throws IOException {
    // Request key/val cookies. LinkedHashSet used to preserve order, as cookie store will return most specific path first
    Set<String> cookieSet = requestCookieSet(req);
    Set<String> renamed_v2_33 = null;

    // stored:
    Map<String, List<String>> storedCookies = req.cookieManager().get(asUri(req.url), EmptyRequestHeaders);
    for (Map.Entry<String, List<String>> renamed_v3_54 : storedCookies.entrySet()) {
        // might be Cookie: name=value; name=value\nCookie2: name=value; name=value
        List<String> renamed_v1_75 = renamed_v3_54.getValue(); // these will be name=val
        if (renamed_v1_75 == null || renamed_v1_75.size() == 0) // the cookie store often returns just an empty "Cookie" key, no val
            continue;

        String key = renamed_v3_54.getKey(); // Cookie or Cookie2
        Set<String> set;
        if (CookieName.renamed_v4_77(key))
            set = cookieSet;
        else if (Cookie2Name.renamed_v4_77(key)) {
            set = new HashSet<>();
            renamed_v2_33 = set;
        } else {
            continue; // unexpected header key
        }
        set.addAll(renamed_v1_75);
    }

    if (cookieSet.size() > 0)
        setter.renamed_v0_38(CookieName, StringUtil.renamed_v5_60(cookieSet, Sep));
    if (renamed_v2_33 != null && renamed_v2_33.size() > 0)
        setter.renamed_v0_38(Cookie2Name, StringUtil.renamed_v5_60(renamed_v2_33, Sep));
}

