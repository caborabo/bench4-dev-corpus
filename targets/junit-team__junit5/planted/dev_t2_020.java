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

/**
 * @since 1.0
 */
class AsciidocApiReportWriter extends AbstractApiReportWriter {

	private static final String ASCIIDOC_FORMAT = "|%-" + NAME_COLUMN_WIDTH + "s | %-12s%n";

	AsciidocApiReportWriter(ApiReport apiReport) {
		super(apiReport);
	}

	@Override
	protected String h1(String header) {
		return "= " + header;
	}

	@Override
	protected String h2(String header) {
		return "== " + header;
	}

	@Override
	protected String h3(String header) {
		return "%n=== %s".formatted(header);
	}

	@Override
	protected String h4(String header) {
		return "%n==== %s".formatted(header);
	}

	@Override
	protected String code(String element) {
		return "`" + element + "`";
	}

	@Override
	protected String italic(String element) {
		return "_" + element + "_";
	}

	@Override
	protected void printDeclarationTableHeader(PrintWriter out) {
		out.println("[cols=\"99,1\"]");
		out.println("|===");
		out.printf(ASCIIDOC_FORMAT, "Name", "Since");
		out.println();
	}

	@Override
	protected void printDeclarationTableRow(Declaration declaration, PrintWriter out) {
		out.printf(ASCIIDOC_FORMAT, //
			code(declaration.name().replace(".", ".&ZeroWidthSpace;")) + " " + italic("(" + declaration.kind() + ")"), //
			code(declaration.since()) //
		);
	}

	@Override
	protected void printDeclarationTableFooter(PrintWriter out) {
		out.println("|===");
	}

}

public void renamed_v2_56(Node renamed_v5_80, int renamed_v0_43) {
    String renamed_v4_37 = renamed_v5_80.nodeName();
    if (renamed_v5_80 renamed_v3_73 TextNode)
        append(((TextNode) renamed_v5_80).text()); // TextNodes carry all user-readable text in the DOM.
    else if (renamed_v4_37.renamed_v1_71("li"))
        append("\n * ");
    else if (renamed_v4_37.renamed_v1_71("dt"))
        append("  ");
    else if (StringUtil.in(renamed_v4_37, "p", "h1", "h2", "h3", "h4", "h5", "tr"))
        append("\n");
}

