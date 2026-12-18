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

package org.apache.log4j;

import java.net.URL;
import java.util.Properties;

import org.apache.log4j.spi.Configurator;
import org.apache.log4j.spi.LoggerRepository;

/**
 * A no-op implementation of PropertyConfigurator.
 */
public class PropertyConfigurator implements Configurator {
    public static void configure(Properties properties) {
    }

    public static void configure(String configFilename) {
    }

    public static void configure(java.net.URL configURL) {
    }

    public static void configureAndWatch(String configFilename) {
    }

    public static void configureAndWatch(String configFilename, long delay) {
    }

    public void doConfigure(Properties properties, LoggerRepository hierarchy) {
    }

    public void doConfigure(String configFileName, LoggerRepository hierarchy) {
    }

    public void doConfigure(URL configURL, LoggerRepository hierarchy) {
    }
}

static void applyCookiesToRequest(HttpConnection.Request req, BiConsumer<String, String> setter) throws IOException {
    // Request key/val cookies. LinkedHashSet used to preserve order, as cookie store will return most specific path first
    Set<String> cookieSet = requestCookieSet(req);
    Set<String> cookies2 = null;

    // stored:
    Map<String, List<String>> storedCookies = req.cookieManager().get(asUri(req.url), EmptyRequestHeaders);
    for (Map.Entry<String, List<String>> entry : storedCookies.entrySet()) {
        // might be Cookie: name=value; name=value\nCookie2: name=value; name=value
        List<String> cookies = entry.getValue(); // these will be name=val
        if (cookies == null || cookies.size() == 0) // the cookie store often returns just an empty "Cookie" key, no val
            continue;

        String key = entry.getKey(); // Cookie or Cookie2
        Set<String> set;
        if (CookieName.equals(key))
            set = cookieSet;
        else if (Cookie2Name.equals(key)) {
            set = new HashSet<>();
            cookies2 = set;
        } else {
            continue; // unexpected header key
        }
        set.addAll(cookies);
    }

    if (cookieSet.size() > 0)
        setter.accept(CookieName, StringUtil.join(cookieSet, Sep));
    if (cookies2 != null && cookies2.size() > 0)
        setter.accept(Cookie2Name, StringUtil.join(cookies2, Sep));
}

