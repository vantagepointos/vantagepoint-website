import type { Metadata } from "next";
import { ShieldCheck } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { PAGE_SEO } from "@/lib/page-seo";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbJsonLd } from "@/lib/structured-data";
import {
  MASTER_TERMS,
  type Block,
  type Cell,
  type Inline,
} from "./content";

export const metadata: Metadata = pageMetadata({
  title: PAGE_SEO.masterTerms.title,
  path: "/master-terms",
  description: PAGE_SEO.masterTerms.description,
});

const card = "rounded-3xl border border-navy/10 bg-white p-8 md:p-10";

function Rich({ parts }: { parts: Inline[] }) {
  return parts.map((part, index) =>
    part.b ? (
      <strong key={index} className="font-semibold text-navy">
        {part.t}
      </strong>
    ) : (
      <span key={index}>{part.t}</span>
    ),
  );
}

function CellText({ cell }: { cell: Cell }) {
  return cell.map((line, index) => (
    <span key={index}>
      {index > 0 ? <br /> : null}
      <Rich parts={line} />
    </span>
  ));
}

function TermsTable({
  headers,
  rows,
  labelledBy,
}: {
  headers: Cell[];
  rows: Cell[][];
  labelledBy?: string;
}) {
  const wide = headers.length > 2;
  return (
    <div className="my-6 overflow-x-auto" tabIndex={0}>
      <table
        className={`w-full border-collapse text-left text-sm ${wide ? "min-w-[68rem]" : "min-w-[32rem]"}`}
        aria-labelledby={labelledBy}
      >
        <thead>
          <tr className="bg-paper">
            {headers.map((cell, index) => (
              <th
                key={index}
                scope="col"
                className="border border-navy/15 px-3 py-2 align-top font-semibold text-navy"
              >
                <CellText cell={cell} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td
                  key={cellIndex}
                  className="border border-navy/15 px-3 py-2 align-top"
                >
                  <CellText cell={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function captionId(index: number) {
  return `master-terms-table-${index}`;
}

function isTableCaption(block: Block, next: Block | undefined) {
  return (
    block.type === "p" &&
    next?.type === "table" &&
    block.parts.length === 1 &&
    block.parts[0]?.b === true &&
    block.parts[0].t.length < 160
  );
}

function TermsBlocks({ blocks }: { blocks: Block[] }) {
  return blocks.map((block, index) => {
    const next = blocks[index + 1];
    const previous = blocks[index - 1];
    if (block.type === "h2" || block.type === "h3") {
      const className =
        block.type === "h2"
          ? "mb-4 mt-12 scroll-mt-28 text-2xl font-semibold tracking-tight text-navy first:mt-0"
          : "mb-3 mt-8 scroll-mt-28 text-lg font-semibold tracking-tight text-navy";
      const Heading = block.type;
      return (
        <Heading key={block.id} id={block.id} className={className}>
          <Rich parts={block.parts} />
        </Heading>
      );
    }
    if (block.type === "table") {
      const labelledBy =
        previous && isTableCaption(previous, block)
          ? captionId(index - 1)
          : undefined;
      return (
        <TermsTable
          key={`table-${index}`}
          headers={block.headers}
          rows={block.rows}
          labelledBy={labelledBy}
        />
      );
    }
    return (
      <p
        key={`p-${index}`}
        id={isTableCaption(block, next) ? captionId(index) : undefined}
        className="mb-4 last:mb-0"
      >
        <Rich parts={block.parts} />
      </p>
    );
  });
}

export default function MasterTermsPage() {
  const toc = MASTER_TERMS.blocks.filter((block) => block.type === "h2");

  return (
    <main id="main" className="bg-paper pb-24">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: MASTER_TERMS.title, path: "/master-terms" },
        ])}
      />
      <div className="mx-auto max-w-3xl px-6 pt-20 md:pt-28">
        <header className="mb-10">
          <div className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-ink">
            <ShieldCheck className="h-4 w-4 text-navy" aria-hidden="true" /> Legal & Compliance
          </div>
          <div data-legal-text="">
            <p className="mb-3 text-base font-semibold text-navy">{MASTER_TERMS.company}</p>
            <h1 className="mb-4 text-4xl font-semibold tracking-tight text-navy md:text-5xl">
              {MASTER_TERMS.title}
            </h1>
            <p className="text-ink">{MASTER_TERMS.updated}</p>
          </div>
        </header>

        <nav aria-label="Table of contents" className="mb-10">
          <p className="mb-3 text-sm font-semibold text-navy">Contents</p>
          <ul className="grid gap-x-8 gap-y-2 sm:grid-cols-2">
            {toc.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-sm text-navy underline decoration-navy/30 underline-offset-4"
                >
                  {section.parts.map((part) => part.t).join("")}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <article data-legal-text="" className={`${card} leading-relaxed text-ink`}>
          <TermsBlocks blocks={MASTER_TERMS.blocks} />
        </article>
      </div>
    </main>
  );
}
