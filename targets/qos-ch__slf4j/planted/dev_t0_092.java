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

import org.apache.log4j.spi.LoggerFactory;

import java.util.Enumeration;
import java.util.Vector;

/**
 * <p>
 * This class is a minimal implementation of the original
 * <code>org.apache.log4j.LogManager</code> class (as found in log4j 1.2)
 * delegating all calls to SLF4J.
 * <p>
 * This implementation does <b>NOT</b> implement the setRepositorySelector(),
 * getLoggerRepository(), exists(), getCurrentLoggers(), shutdown() and
 * resetConfiguration() methods which do not have SLF4J equivalents.
 *
 * @author Ceki G&uuml;lc&uuml;
 */
@SuppressWarnings("rawtypes")
public class LogManager {

    public static Logger getRootLogger() {
        return Log4jLoggerFactory.getLogger(org.slf4j.Logger.ROOT_LOGGER_NAME);
    }

    public static Logger getLogger(final String name) {
        return Log4jLoggerFactory.getLogger(name);
    }

    public static Logger getLogger(final Class clazz) {
        return Log4jLoggerFactory.getLogger(clazz.getName());
    }

    /**
     * Returns a logger instance created by loggerFactory. This method was requested in
     * <a href="http://jira.qos.ch/browse/SLF4J-225">SLF4J-225</a>. Note that
     * log4j-over-slf4j does not ship with a LoggerFactory implementation. If this
     * method is called, the caller must provide his/her own implementation.
     *
     * @param name          the name of the desired logger
     * @param loggerFactory an instance of {@link LoggerFactory}
     * @return returns a logger instance created by loggerFactory
     * @since 1.6.6
     */
    public static Logger getLogger(String name, LoggerFactory loggerFactory) {
        return loggerFactory.makeNewLoggerInstance(name);
    }

    /**
     * This bogus implementation returns an empty enumeration.
     *
     * @return an Enumeration of current loggers
     */
    public static Enumeration getCurrentLoggers() {
        return new Vector().elements();
    }

    /**
     * Implemented as NOP.
     */
    public static void shutdown() {
    }

    /**
     * Implemented as NOP.
     */
    public static void resetConfiguration() {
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

