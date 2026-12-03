import React from "react";

const BlockNoteRenderer = ({ content }) => {
  if (!content) return null;

  let blocks = [];
  if (Array.isArray(content)) {
    blocks = content;
  } else if (typeof content === "string") {
    try {
      const parsed = JSON.parse(content);
      if (Array.isArray(parsed)) {
        blocks = parsed;
      } else {
        // Fallback jika konten berupa plain text lama
        return (
          <div className="space-y-4 text-slate-700 font-dm text-base leading-[1.85]">
            {content
              .split(/\n{2,}/)
              .filter(Boolean)
              .map((para, i) => (
                <p key={i}>{para}</p>
              ))}
          </div>
        );
      }
    } catch {
      return (
        <div className="space-y-4 text-slate-700 font-dm text-base leading-[1.85]">
          {content
            .split(/\n{2,}/)
            .filter(Boolean)
            .map((para, i) => (
              <p key={i}>{para}</p>
            ))}
        </div>
      );
    }
  }

  if (!Array.isArray(blocks) || blocks.length === 0) return null;

  const getTextAlign = (align) => {
    switch (align) {
      case "center":
        return "text-center";
      case "right":
        return "text-right";
      case "justify":
        return "text-justify";
      default:
        return "text-left";
    }
  };

  const getFlexAlign = (align) => {
    switch (align) {
      case "center":
        return "items-center";
      case "right":
        return "items-end";
      default:
        return "items-start";
    }
  };

  const renderInlineContent = (inlineContent) => {
    if (!inlineContent) return null;
    if (typeof inlineContent === "string") return inlineContent;
    if (!Array.isArray(inlineContent)) return null;

    return inlineContent.map((item, index) => {
      if (!item) return null;

      if (typeof item === "string") {
        return <span key={index}>{item}</span>;
      }

      if (item.type === "link") {
        return (
          <a
            key={index}
            href={item.href}
            target={item.href?.startsWith("/") ? "_self" : "_blank"}
            rel="noopener noreferrer"
            className="text-[#5399EF] font-semibold underline decoration-[#5399EF]/50 underline-offset-4 hover:text-[#01002A] transition-colors"
          >
            {renderInlineContent(item.content) || item.text || item.href}
          </a>
        );
      }

      if (item.type === "text" || item.text !== undefined) {
        let classes = "";
        if (item.styles?.bold) classes += "font-bold text-[#01002A] ";
        if (item.styles?.italic) classes += "italic ";
        if (item.styles?.underline) classes += "underline underline-offset-4 ";
        if (item.styles?.strike) classes += "line-through ";
        if (item.styles?.code) {
          classes +=
            "px-1.5 py-0.5 rounded-md bg-slate-100 text-[#01002A] font-mono text-[0.9em] ";
        }

        return (
          <span key={index} className={classes.trim() || undefined}>
            {item.text}
          </span>
        );
      }

      return null;
    });
  };

  const renderBlockList = (blockNodes) => {
    const elements = [];
    let listBuffer = [];
    let listType = null;

    const flushList = () => {
      if (listBuffer.length > 0) {
        const ListTag = listType === "bullet" ? "ul" : "ol";
        elements.push(
          <ListTag
            key={`list-${elements.length}`}
            className={`pl-6 my-3 space-y-2 text-slate-700 text-[15px] sm:text-[16.5px] leading-[1.8] ${
              listType === "bullet"
                ? "list-disc marker:text-[#5399EF]"
                : "list-decimal marker:font-bold marker:text-[#01002A]"
            }`}
          >
            {listBuffer}
          </ListTag>
        );
        listBuffer = [];
        listType = null;
      }
    };

    blockNodes.forEach((block, index) => {
      const key = block.id || `block-${index}`;
      const align = block.props?.textAlignment || "left";
      const textAlignClass = getTextAlign(align);

      switch (block.type) {
        case "paragraph": {
          flushList();
          const hasContent =
            Array.isArray(block.content) &&
            block.content.some((c) => (typeof c === "string" ? c.trim() : c?.text?.trim() || c?.type === "link"));

          if (!hasContent) {
            elements.push(<div key={key} className="h-2" />);
          } else {
            elements.push(
              <p
                key={key}
                className={`text-slate-700 text-[15.5px] sm:text-[16.5px] leading-[1.85] ${textAlignClass}`}
              >
                {renderInlineContent(block.content)}
              </p>
            );
          }
          break;
        }

        case "heading": {
          flushList();
          const level = Math.min(Math.max(Number(block.props?.level) || 2, 1), 4);
          const HeadingTag = `h${level}`;
          const sizeClass =
            level === 1
              ? "text-2xl sm:text-3xl mt-8 mb-3"
              : level === 2
              ? "text-xl sm:text-2xl mt-7 mb-2.5"
              : "text-lg sm:text-xl mt-6 mb-2";

          elements.push(
            <HeadingTag
              key={key}
              className={`font-black text-[#01002A] leading-snug tracking-tight font-syne ${sizeClass} ${textAlignClass}`}
            >
              {renderInlineContent(block.content)}
            </HeadingTag>
          );
          break;
        }

        case "quote": {
          flushList();
          elements.push(
            <blockquote
              key={key}
              className="my-5 pl-5 pr-4 py-4 border-l-4 border-[#5399EF] bg-blue-50/40 rounded-r-2xl italic text-slate-700 text-[15.5px] sm:text-base leading-relaxed"
            >
              {renderInlineContent(block.content)}
            </blockquote>
          );
          break;
        }

        case "bulletListItem":
        case "numberedListItem": {
          const currentType = block.type === "bulletListItem" ? "bullet" : "numbered";
          if (listType && listType !== currentType) {
            flushList();
          }
          listType = currentType;

          listBuffer.push(
            <li key={key} className={`pl-1 leading-[1.8] ${textAlignClass}`}>
              <div>{renderInlineContent(block.content)}</div>
              {Array.isArray(block.children) && block.children.length > 0 && (
                <div className="mt-1.5">{renderBlockList(block.children)}</div>
              )}
            </li>
          );
          break;
        }

        case "checkListItem": {
          flushList();
          const checked = Boolean(block.props?.checked);
          elements.push(
            <div key={key} className="flex items-start gap-2.5 my-1.5 text-slate-700">
              <span
                className={`mt-1 w-4 h-4 rounded flex items-center justify-center text-[10px] shrink-0 ${
                  checked
                    ? "bg-[#5399EF] text-white"
                    : "border border-slate-300 bg-white"
                }`}
              >
                {checked ? "✓" : ""}
              </span>
              <span className={checked ? "line-through text-slate-400" : ""}>
                {renderInlineContent(block.content)}
              </span>
            </div>
          );
          break;
        }

        case "table": {
          flushList();
          const rows = block.content?.rows || [];
          if (rows.length > 0) {
            elements.push(
              <div key={key} className="my-6 overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-sm text-left border-collapse">
                  <tbody>
                    {rows.map((row, rIdx) => (
                      <tr
                        key={rIdx}
                        className={
                          rIdx === 0
                            ? "bg-[#01002A] text-white font-syne font-bold"
                            : "border-t border-slate-100 even:bg-slate-50/60 text-slate-700"
                        }
                      >
                        {(row.cells || []).map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-3 align-top">
                            {renderInlineContent(Array.isArray(cell) ? cell : cell?.content)}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
          }
          break;
        }

        case "image": {
          flushList();
          const flexAlign = getFlexAlign(align);
          if (block.props?.url) {
            elements.push(
              <figure key={key} className={`my-7 flex flex-col ${flexAlign}`}>
                <img
                  src={block.props.url}
                  alt={block.props?.caption || block.props?.name || "Dokumentasi kegiatan BEM PNJ"}
                  loading="lazy"
                  className="rounded-2xl w-full max-h-[480px] object-cover bg-slate-100 border border-slate-100 shadow-sm"
                />
                {block.props?.caption && (
                  <figcaption className="text-xs sm:text-sm text-slate-500 mt-2.5 italic font-dm">
                    {block.props.caption}
                  </figcaption>
                )}
              </figure>
            );
          }
          break;
        }

        case "divider": {
          flushList();
          elements.push(<hr key={key} className="my-6 border-slate-200" />);
          break;
        }

        default: {
          flushList();
          if (Array.isArray(block.content) && block.content.length > 0) {
            elements.push(
              <p
                key={key}
                className={`text-slate-700 text-[15.5px] sm:text-[16.5px] leading-[1.85] ${textAlignClass}`}
              >
                {renderInlineContent(block.content)}
              </p>
            );
          }
          break;
        }
      }
    });

    flushList();
    return elements;
  };

  return (
    <div className="flex flex-col gap-4 text-slate-800 font-dm">
      {renderBlockList(blocks)}
    </div>
  );
};

export default BlockNoteRenderer;
