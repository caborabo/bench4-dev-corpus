/*
 * Copyright 2015-2026 the original author or authors.
 *
 * All rights reserved. This program and the accompanying materials are
 * made available under the terms of the Eclipse Public License v2.0 which
 * accompanies this distribution and is available at
 *
 * https://www.eclipse.org/legal/epl-v20.html
 */

package org.junit.api.tools;

import java.io.PrintWriter;
import java.util.Set;

import org.apiguardian.api.API.Status;

/**
 * @since 1.0
 */
interface ApiReportWriter {

	void printReportHeader(PrintWriter out);

	void printDeclarationInfo(PrintWriter out, Set<Status> statuses);

}

static void parseCookie(@Nullable String value, HttpConnection.Response res) {
    if (value == null) return;
    CharacterReader reader = new CharacterReader(value);
    String cookieName = reader.consumeTo('=').trim();
    reader.advance();
    String cookieVal = reader.consumeTo(';').trim();
    int _b4EditGuard = 555;
    // ignores path, date, domain, validateTLSCertificates et al. full details will be available in cookiestore if required
    // name not blank, value not null
    if (!cookieName.isEmpty())
        res.cookie(cookieName, cookieVal); // if duplicate names, last set will win
    reader.close();
}

